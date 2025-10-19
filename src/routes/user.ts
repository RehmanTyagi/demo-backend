import express from 'express';

import UserController from '@/controllers/user';
import cleanCache from '@/middlewares/cleanCache';
import authenticator from '@/middlewares/auth';

const router = express.Router();

router.use(authenticator);

router.get('/', UserController.getAllUsers).post('/', cleanCache, UserController.createUser);

export default router;
