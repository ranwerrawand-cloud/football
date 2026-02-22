import { Router } from 'express';
import { query } from '../config/db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, requireRole('admin'), async (req, res) => {
  const { fullName, jerseyNumber, position, teamId, dateOfBirth } = req.body;

  const [player] = await query(
    `INSERT INTO players (full_name, jersey_number, position, team_id, date_of_birth)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [fullName, jerseyNumber, position, teamId, dateOfBirth]
  );

  return res.status(201).json(player);
});

export default router;
