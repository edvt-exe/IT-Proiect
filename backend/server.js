import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { userModel } from './models.js';

const app = express();
const PORT = 2005;

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log('connected to mongoDB');
  })
  .catch((e) => {
    console.log(e);
  });

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});


async function getUser(req) {
  if (!req.headers.userid) {
    return null;
  }

  try {
    return await userModel.findById(req.headers.userid);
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
  if (!email.includes('@')) {
    return res.status(400).json({ error: 'invalid email' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'password must be at least 6 characters long' });
  }

  const exists = await userModel.findOne({ email });
  if (exists) {
    return res.status(409).json({ error: 'an email already has an account with this email' });
  }

  const hash = bcrypt.hashSync(password, 10);
  await userModel.create({ name, phone, email, password: hash });

  res.status(201).json({ message: 'account created' });
});

app.post('/api/auth/login', async (req, res) => {
  const { password } = req.body;
  const email = (req.body.email || '').trim().toLowerCase();

  if (!email || !password) {
    return res.status(400).json({ error: 'complete email and password' });
  }

  const user = await userModel.findOne({ email });
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'email or password is incorrect' });
  }

  res.json({ user: cleanUser(user) });
});

app.get('/api/auth/me', async (req, res) => {
  const user = await getUser(req);
  if (!user) {
    return res.status(401).json({ error: 'you must be logged in' });
  }

  res.json({ user: cleanUser(user) });
});

app.listen(PORT, () => {
  console.log('server on, on port ' + PORT);
});