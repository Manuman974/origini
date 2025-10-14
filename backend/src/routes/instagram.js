import { Router } from 'express';
const router = Router();

router.get('/', (_req, res) => {
  res.json([
    { id: '1', imageUrl: '/placeholder1.jpg', caption: 'Antipasti maison', permalink: '#' },
    { id: '2', imageUrl: '/placeholder2.jpg', caption: 'Pasta fresca', permalink: '#' },
    { id: '3', imageUrl: '/placeholder3.jpg', caption: 'Dolci', permalink: '#' }
  ]);
});

export default router;