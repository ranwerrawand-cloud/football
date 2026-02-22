import { Router } from 'express';
import { query } from '../config/db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, requireRole('admin'), async (req, res) => {
  const { name, logoUrl, coachName } = req.body;
  const [team] = await query(
    `INSERT INTO teams (name, logo_url, coach_name, created_by)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, logoUrl, coachName, req.user.id]
  );

  return res.status(201).json(team);
});

export default router;
