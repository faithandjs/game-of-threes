type AuthDetails = {
  email: string;
  password: string;
  name?: string;
};

type HeaderTexts = {
  title?: string;
  sub?: string | React.ReactNode | ((openLogin: () => void) => React.ReactNode);
};

type Leaderboard = {
  created_at: string;
  display_name: string;
  id: number;
  plays_per_day: number;
  user_id: string;
  wins: number;
};

type Kids = { children: React.ReactNode };

type ModalControl = { opened: boolean; close: () => void; open?: () => void };
type LeaderboardRow = {
  user_id: string;
  display_name: string;
  plays_per_day: number;
  wins: number;
};
