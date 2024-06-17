type AuthDetails = {
  email: string;
  password: string;
};

type HeaderTexts = { title?: string; sub?: string | React.ReactNode };

type Leaderboard = {
  created_at: string;
  display_name: string;
  id: number;
  plays_per_day: number;
  user_id: string;
  wins: number;
};
