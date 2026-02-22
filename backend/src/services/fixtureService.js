export function generateLeagueFixtures(teamIds, homeAway = false) {
  if (teamIds.length % 2 !== 0) {
    teamIds.push(null);
  }

  const rounds = [];
  const teams = [...teamIds];
  const totalRounds = teams.length - 1;

  for (let round = 0; round < totalRounds; round += 1) {
    const matches = [];
    for (let i = 0; i < teams.length / 2; i += 1) {
      const home = teams[i];
      const away = teams[teams.length - 1 - i];
      if (home && away) {
        matches.push({ homeTeamId: home, awayTeamId: away });
      }
    }
    rounds.push(matches);
    teams.splice(1, 0, teams.pop());
  }

  if (!homeAway) return rounds;

  const reverseRounds = rounds.map((round) =>
    round.map((match) => ({
      homeTeamId: match.awayTeamId,
      awayTeamId: match.homeTeamId
    }))
  );

  return [...rounds, ...reverseRounds];
}

export function generateKnockoutFixtures(teamIds) {
  const shuffled = [...teamIds].sort(() => Math.random() - 0.5);
  const fixtures = [];

  for (let i = 0; i < shuffled.length; i += 2) {
    if (shuffled[i + 1]) {
      fixtures.push({ homeTeamId: shuffled[i], awayTeamId: shuffled[i + 1] });
    }
  }

  return fixtures;
}
