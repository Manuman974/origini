import { Router } from 'express';
import { z } from 'zod';

const router = Router();

const schema = z.object({
  name: z.string().trim().min(1, 'Nom requis'),
  email: z.string().trim().email('Email invalide'),
  message: z.string().trim().min(10, 'Message trop court (10 caractères min)')
});

router.post('/', (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid form data', details: parsed.error.flatten() });
  }
  const { name, email, message } = parsed.data;

  // ⬇⬇⬇ Pas d’SMTP : on simule l’envoi et on confirme
  console.log('[CONTACT DEMO]', { name, email, message });
  return res.json({ ok: true });
});

export default router;