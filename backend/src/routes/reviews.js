import { Router } from 'express';
const router = Router();

router.get('/', (_req, res) => {
  res.json({
    rating: 4.8,
    total: 128,
    reviews: [
      { author: 'Camille D.', text: 'Délicieux et service impeccable !', rating: 5 },
      { author: 'Yannis P.', text: 'Vrai goût d’Italie, je recommande.', rating: 5 },
      { author: 'Sofia L.', text: 'Organisation parfaite pour notre événement.', rating: 5 }
    ]
  });
});

export default router;
