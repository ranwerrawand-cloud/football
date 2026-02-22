import { Router } from 'express';
import { query } from '../config/db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', async (_req, res) => {
  const tournaments = await query('SELECT * FROM tournaments ORDER BY created_at DESC');
  return res.json(tournaments);
});

router.post('/', requireAuth, requireRole('admin'), async (req, res) => {
  const {
    name,
    description,
    startDate,
    endDate,
    tournamentType,
    numberOfTeams,
    pointsForWin = 3,
    pointsForDraw = 1,
    pointsForLoss = 0
  } = req.body;

  const [tournament] = await query(
    `INSERT INTO tournaments (
      name, description, start_date, end_date, tournament_type,
      number_of_teams, points_for_win, points_for_draw, points_for_loss, created_by
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    RETURNING *`,
    [
      name,
      description,
      startDate,
      endDate,
      tournamentType,
      numberOfTeams,
      pointsForWin,
      pointsForDraw,
      pointsForLoss,
      req.user.id
    ]
  );

  return res.status(201).json(tournament);
});

export default router;
