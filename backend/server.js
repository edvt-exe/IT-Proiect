import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { userModel, vlogModel } from './models.js';

const app = express();
const PORT = 2005;

if (!process.env.JWT_SECRET) {
  console.log('add JWT_SECRET to the .env file');
  process.exit(1);
}

app.use(cors());
app.use(express.json());

const uploadsDir = path.join(import.meta.dirname, 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/uploads', express.static(uploadsDir));

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadsDir,
    filename: (req, file, cb) => {
      const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, unique + path.extname(file.originalname).toLowerCase());
    },
  }),
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'image' && !file.mimetype.startsWith('image/')) {
      return cb(new Error('the placeholder must be an image'));
    }
    if (file.fieldname === 'video' && !file.mimetype.startsWith('video/')) {
      return cb(new Error('the video file must be a video'));
    }
    cb(null, true);
  },
});

const uploadFields = upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 },
]);

function removeFile(url) {
  if (!url) return;
  fs.unlink(path.join(uploadsDir, path.basename(url)), () => {});
}

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log('connected to the database');
  })
  .catch((e) => {
    console.log(e);
  });

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

async function getUser(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return null;
  }

  try {
    const data = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    return await userModel.findById(data.id);
  } catch (e) {
    return null;
  }
}

function cleanUser(user) {
  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    role: user.role,
  };
}

app.post('/api/auth/register', async (req, res) => {
  const { name, phone, password } = req.body;
  const email = (req.body.email || '').trim().toLowerCase();

  if (!name || !phone || !email || !password) {
    return res.status(400).json({ error: 'complete all fields' });
  }
  if (!/^\d+$/.test(phone)) {
    return res.status(400).json({ error: 'the phone number must contain only digits' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ error: 'invalid email' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'the password must be at least 6 characters long' });
  }

  const exists = await userModel.findOne({ email });
  if (exists) {
    return res.status(409).json({ error: 'an account with this email already exists' });
  }

  const hash = bcrypt.hashSync(password, 10);
  await userModel.create({ name, phone, email, password: hash });

  res.status(201).json({ message: 'account created' });
});

app.post('/api/auth/login', async (req, res) => {
  const { password } = req.body;
  const email = (req.body.email || '').trim().toLowerCase();

  if (!email || !password) {
    return res.status(400).json({ error: 'complete the email and password fields' });
  }

  const user = await userModel.findOne({ email });
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'email or password is incorrect' });
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ user: cleanUser(user), token });
});

app.post('/api/auth/forgot-password', async (req, res) => {
  const email = (req.body.email || '').trim().toLowerCase();

  if (!email) {
    return res.status(400).json({ error: 'complete the email field' });
  }

  const user = await userModel.findOne({ email });
  if (user) {
    user.resetToken = crypto.randomBytes(20).toString('hex');
    user.resetExpires = Date.now() + 15 * 60 * 1000;
    await user.save();

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    console.log('reset link for ' + email + ': ' + clientUrl + '/reset-password/' + user.resetToken);
  }

  res.json({ message: 'if the email has an account, a reset link was sent' });
});

app.post('/api/auth/reset-password', async (req, res) => {
  const { token, password } = req.body;

  if (!token || !password) {
    return res.status(400).json({ error: 'complete the password field' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'the password must be at least 6 characters long' });
  }

  const user = await userModel.findOne({ resetToken: token, resetExpires: { $gt: Date.now() } });
  if (!user) {
    return res.status(400).json({ error: 'the reset link is invalid or expired' });
  }

  user.password = bcrypt.hashSync(password, 10);
  user.resetToken = undefined;
  user.resetExpires = undefined;
  await user.save();

  res.json({ message: 'password changed' });
});

app.get('/api/auth/me', async (req, res) => {
  const user = await getUser(req);
  if (!user) {
    return res.status(401).json({ error: 'you must be logged in' });
  }

  res.json({ user: cleanUser(user) });
});

function makeVlog(vlog, user) {
  return {
    id: vlog.id,
    title: vlog.title,
    description: vlog.description,
    image: vlog.image,
    video: vlog.video,
    views: vlog.views,
    author: vlog.author,
    likes: vlog.likes.length,
    liked: user ? vlog.likes.includes(user.id) : false,
    tags: vlog.tags,
  };
}

function makeTags(text) {
  const result = [];
  const parts = (text || '').split(',');

  for (const part of parts) {
    const tag = part.trim().toLowerCase();
    if (tag !== '' && !result.includes(tag)) {
      result.push(tag);
    }
  }
  return result;
}

app.get('/api/vlogs', async (req, res) => {
  const user = await getUser(req);

  const filter = {};
  if (req.query.tags) {
    filter.tags = { $in: req.query.tags.split(',') };
  }

  const vlogs = await vlogModel.find(filter).sort({ _id: -1 });
  res.json({ vlogs: vlogs.map((v) => makeVlog(v, user)) });
});

app.get('/api/vlogs/top', async (req, res) => {
  const user = await getUser(req);

  const vlogs = await vlogModel.find();
  vlogs.sort((a, b) => b.likes.length - a.likes.length);

  const top = vlogs.slice(0, 3);
  res.json({ vlogs: top.map((v) => makeVlog(v, user)) });
});

app.get('/api/vlogs/mine', async (req, res) => {
  const user = await getUser(req);
  if (!user) {
    return res.status(401).json({ error: 'you must be logged in' });
  }

  const vlogs = await vlogModel.find({ userId: user.id }).sort({ _id: -1 });
  res.json({ vlogs: vlogs.map((v) => makeVlog(v, user)) });
});

app.get('/api/vlogs/:id', async (req, res) => {
  const user = await getUser(req);

  const vlog = await vlogModel.findById(req.params.id);
  if (!vlog) {
    return res.status(404).json({ error: 'the vlog does not exist' });
  }

  vlog.views = vlog.views + 1;
  await vlog.save();

  res.json({ vlog: makeVlog(vlog, user) });
});

app.post('/api/vlogs', uploadFields, async (req, res) => {
  const user = await getUser(req);
  if (!user) {
    return res.status(401).json({ error: 'you must be logged in' });
  }

  const files = req.files || {};
  const { title, description, tags } = req.body;
  if (!title) {
    if (files.image) removeFile(files.image[0].filename);
    if (files.video) removeFile(files.video[0].filename);
    return res.status(400).json({ error: 'the title is required' });
  }

  const vlog = await vlogModel.create({
    userId: user.id,
    author: user.name,
    title,
    description: description || '',
    tags: makeTags(tags),
    image: files.image ? '/uploads/' + files.image[0].filename : '',
    video: files.video ? '/uploads/' + files.video[0].filename : '',
  });

  res.status(201).json({ id: vlog.id });
});

app.post('/api/vlogs/:id/like', async (req, res) => {
  const user = await getUser(req);
  if (!user) {
    return res.status(401).json({ error: 'you must be logged in' });
  }

  const vlog = await vlogModel.findById(req.params.id);
  if (!vlog) {
    return res.status(404).json({ error: 'the vlog does not exist' });
  }

  const liked = vlog.likes.includes(user.id);
  if (liked) {
    vlog.likes = vlog.likes.filter((id) => id !== user.id);
  } else {
    vlog.likes.push(user.id);
  }
  await vlog.save();

  res.json({ liked: !liked, likes: vlog.likes.length });
});

app.put('/api/vlogs/:id', async (req, res) => {
  const user = await getUser(req);
  if (!user) {
    return res.status(401).json({ error: 'you must be logged in' });
  }

  const vlog = await vlogModel.findById(req.params.id);
  if (!vlog) {
    return res.status(404).json({ error: 'the vlog does not exist' });
  }
  if (vlog.userId !== user.id) {
    return res.status(403).json({ error: 'this is not your vlog' });
  }

  const { title, description, tags } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'the title is required' });
  }

  vlog.title = title;
  vlog.description = description || '';
  vlog.tags = makeTags(tags);
  await vlog.save();

  res.json({ message: 'vlog saved' });
});

app.delete('/api/vlogs/:id', async (req, res) => {
  const user = await getUser(req);
  if (!user) {
    return res.status(401).json({ error: 'you must be logged in' });
  }

  const vlog = await vlogModel.findById(req.params.id);
  if (!vlog) {
    return res.status(404).json({ error: 'the vlog does not exist' });
  }
  if (vlog.userId !== user.id && user.role !== 'admin') {
    return res.status(403).json({ error: 'you are not allowed to delete this vlog' });
  }

  removeFile(vlog.image);
  removeFile(vlog.video);
  await vlog.deleteOne();
  res.json({ message: 'vlog deleted' });
});

app.get('/api/tags', async (req, res) => {
  const search = (req.query.search || '').toLowerCase();

  const all = await vlogModel.distinct('tags');
  const found = all.filter((t) => t.includes(search));

  found.sort();
  res.json({ tags: found });
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log('server on, on port ' + PORT);
});
