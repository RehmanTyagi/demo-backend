import { Request, Response } from 'express';
import usersModel from '@/models/user';
import { clearHash } from '@/utils/cache';

async function getAllUsers(req: Request, res: Response) {
  console.log('s', req.user);
  try {
    const users = await usersModel.find().cache({ key: req.user.id });
    res.status(200).json({ message: 'Users fetched', data: { users, length: users.length } });
  } catch (error: any) {
    console.error(error.message);
  }
}

async function createUser(req: Request, res: Response) {
  try {
    const user = await usersModel.create(req.body);
    res.status(201).json({ message: 'User created', data: user });
  } catch (error: any) {
    console.error(error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
  await clearHash('default');
}

export default {
  getAllUsers,
  createUser,
};
