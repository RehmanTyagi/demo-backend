import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: String,
    email: String,
    password: String,
  },
  { timestamps: true },
);

const usersModel = mongoose.model('demoUsers', userSchema);

export default usersModel;
