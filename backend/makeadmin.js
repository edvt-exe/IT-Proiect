import 'dotenv/config';
import mongoose from 'mongoose';
import { userModel } from './models.js';

const email = process.argv[2];
await mongoose.connect(process.env.MONGO_URL);

const user = await userModel.findOneAndUpdate({ email }, { role: 'admin' });
if (!user) {
  console.log('there is no user with this email');
} else {
  console.log(email + ' is now an admin');
}

await mongoose.disconnect();
