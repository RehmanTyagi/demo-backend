import mongoose from 'mongoose';
import keys from '@/config/config';

async function connectMongoDB() {
  try {
    const { connection: db } = await mongoose.connect(keys.mongoURI);

    console.log('Connected to MongoDB');

    db.on('error', (err) => {
      console.error('mongo error', err);
    });

    db.on('disconnected', () => {
      console.warn('mongo database disconnected');
    });
  } catch (error) {
    console.error(error);
  }
}

export default connectMongoDB;
