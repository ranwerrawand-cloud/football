CREATE TYPE user_role AS ENUM ('admin', 'referee', 'viewer');
CREATE TYPE tournament_type AS ENUM ('league', 'knockout', 'group_knockout');
CREATE TYPE match_status AS ENUM ('scheduled', 'live', 'finished');
CREATE TYPE player_position AS ENUM ('Goalkeeper', 'Defender', 'Midfielder', 'Forward');
CREATE TYPE event_type AS ENUM (
  'goal',
  'own_goal',
  'penalty_goal',
  'yellow_card',
  'red_card',
  'substitution_in',
  'substitution_out'
);

CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'viewer',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tournaments (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  tournament_type tournament_type NOT NULL,
  number_of_teams INT NOT NULL,
  points_for_win INT NOT NULL DEFAULT 3,
  points_for_draw INT NOT NULL DEFAULT 1,
  points_for_loss INT NOT NULL DEFAULT 0,
  created_by BIGINT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE teams (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  logo_url TEXT,
  coach_name TEXT,
  created_by BIGINT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tournament_teams (
  tournament_id BIGINT NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  PRIMARY KEY (tournament_id, id)
);

CREATE TABLE players (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  jersey_number INT NOT NULL,
  position player_position NOT NULL,
  team_id BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  date_of_birth DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE matches (
  id BIGSERIAL PRIMARY KEY,
  tournament_id BIGINT NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  home_team_id BIGINT NOT NULL REFERENCES teams(id),
  away_team_id BIGINT NOT NULL REFERENCES teams(id),
  referee_id BIGINT REFERENCES users(id),
  home_score INT NOT NULL DEFAULT 0,
  away_score INT NOT NULL DEFAULT 0,
  status match_status NOT NULL DEFAULT 'scheduled',
  match_date TIMESTAMPTZ,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE match_events (
  id BIGSERIAL PRIMARY KEY,
  match_id BIGINT NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  team_id BIGINT NOT NULL REFERENCES teams(id),
  player_id BIGINT REFERENCES players(id),
  event_type event_type NOT NULL,
  minute INT NOT NULL,
  extra_time INT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
