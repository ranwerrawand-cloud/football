import { Router } from 'express';
import { query } from '../config/db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/dashboard', requireAuth, requireRole('admin'), async (_req, res) => {
  const [totals] = await query(
    `SELECT
      (SELECT COUNT(*) FROM tournaments) AS total_tournaments,
      (SELECT COUNT(*) FROM matches WHERE status = 'finished') AS total_matches_played,
      (SELECT COALESCE(SUM(home_score + away_score), 0) FROM matches WHERE status = 'finished') AS total_goals`
  );

  const avgGoals =
    Number(totals.total_matches_played) > 0
      ? Number(totals.total_goals) / Number(totals.total_matches_played)
      : 0;

  return res.json({ ...totals, average_goals_per_match: Number(avgGoals.toFixed(2)) });
});

export default router;
