import { Router } from 'express';
import { query } from '../config/db.js';
import { calculateStandings } from '../services/standingsService.js';

const router = Router();

router.get('/:tournamentId', async (req, res) => {
  const { tournamentId } = req.params;
  const [tournament] = await query('SELECT * FROM tournaments WHERE id = $1', [tournamentId]);
  const matches = await query('SELECT * FROM matches WHERE tournament_id = $1', [tournamentId]);

  const standings = calculateStandings(matches, {
    win: tournament.points_for_win,
    draw: tournament.points_for_draw,
    loss: tournament.points_for_loss
  });

  return res.json(standings);
});

export default router;
