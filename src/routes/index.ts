import express from 'express';

import UserRoutes from '@/routes/user';

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Welcome to Express Backend APIs');
});

router.use('/users', UserRoutes);

export default router;
