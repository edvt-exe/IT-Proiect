import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  password: String,
  role: { type: String, default: 'user' },
  resetToken: String,
  resetExpires: Number,
});

const vlogSchema = new mongoose.Schema({
  userId: String,
  author: String,
  title: String,
  description: String,
  image: String,
  video: String,
  views: { type: Number, default: 0 },
  tags: [String],
  likes: [String],
  createdAt: { type: Date, default: Date.now },
});

export const userModel = mongoose.model('users', userSchema);
export const vlogModel = mongoose.model('vlogs', vlogSchema);