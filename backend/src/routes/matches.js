import { Router } from 'express';
import { query } from '../config/db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import {
  generateKnockoutFixtures,
  generateLeagueFixtures
} from '../services/fixtureService.js';

export default function matchRoutes(io) {
  const router = Router();

  router.post('/generate/:tournamentId', requireAuth, requireRole('admin'), async (req, res) => {
    const { tournamentId } = req.params;
    const { homeAway = false } = req.body;

    const [tournament] = await query('SELECT * FROM tournaments WHERE id = $1', [tournamentId]);
    const teams = await query('SELECT id FROM tournament_teams WHERE tournament_id = $1', [tournamentId]);
    const teamIds = teams.map((row) => row.id);

    const rounds =
      tournament.tournament_type === 'league'
        ? generateLeagueFixtures(teamIds, homeAway)
        : [generateKnockoutFixtures(teamIds)];

    const created = [];
    for (const round of rounds) {
      for (const fixture of round) {
        const [match] = await query(
          `INSERT INTO matches (tournament_id, home_team_id, away_team_id, status)
           VALUES ($1, $2, $3, 'scheduled')
           RETURNING *`,
          [tournamentId, fixture.homeTeamId, fixture.awayTeamId]
        );
        created.push(match);
      }
    }

    return res.status(201).json(created);
  });

  router.post('/:matchId/events', requireAuth, requireRole('referee', 'admin'), async (req, res) => {
    const { matchId } = req.params;
    const { teamId, playerId, eventType, minute, extraTime } = req.body;

    const [event] = await query(
      `INSERT INTO match_events (match_id, team_id, player_id, event_type, minute, extra_time)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [matchId, teamId, playerId, eventType, minute, extraTime || null]
    );

    if (['goal', 'penalty_goal', 'own_goal'].includes(eventType)) {
      const [match] = await query('SELECT home_team_id, away_team_id FROM matches WHERE id = $1', [matchId]);

      let incrementHome = false;
      if (eventType === 'own_goal') {
        incrementHome = Number(teamId) === Number(match.away_team_id);
      } else {
        incrementHome = Number(teamId) === Number(match.home_team_id);
      }

      await query(
        incrementHome
          ? 'UPDATE matches SET home_score = home_score + 1 WHERE id = $1'
          : 'UPDATE matches SET away_score = away_score + 1 WHERE id = $1',
        [matchId]
      );
    }

    io.to(`match:${matchId}`).emit('match:event', event);
    return res.status(201).json(event);
  });

  return router;
}
