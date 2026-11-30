import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { userModel, vlogModel } from './models.js';

await mongoose.connect(process.env.MONGO_URL);
const total = await vlogModel.countDocuments();

if (total > 0) {
  console.log('there are already vlogs in the database, skipping seed');
} else {
  let user = await userModel.findOne({ email: 'test@vlogit.ro' });
  if (!user) {
    user = await userModel.create({
      name: 'Test User',
      phone: '0700000000',
      email: 'test@vlogit.ro',
      password: bcrypt.hashSync('test123', 10),
    });
  }

  const vlogs = [
    ['Am gasit 50 de lei', 'Chiar azi dimineata, pe trotuar.', 'random, bani'],
    ['L-am vazut pe Ozzy pe platou', 'Nu glumesc, era chiar el.', 'celebritati, travel'],
    ['Sidequest neplanuit', 'Am plecat la cumparaturi si am ajuns la munte.', 'travel, aventura'],
    ['Spiderman la volei', 'Da, a fost real.', 'random, sport'],
  ];

  for (const [title, description, tags] of vlogs) {
    await vlogModel.create({
      userId: user.id,
      author: user.name,
      title,
      description,
      tags: tags.split(', '),
    });
  }

  console.log('database seeded with test user and vlogs');
}

await mongoose.disconnect();
