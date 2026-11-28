import {
  getUser,
  googleSignUp,
  joinBoard,
  leaderboard,
  logIn,
  myPaths,
  signOut,
  signUp,
  syncUntrackedWins,
  updateBoard,
  updateUser,
  userInfo,
} from "@/utils";
import { createBuilder } from "@ibnlanre/builder";

export const builder = createBuilder(
  {
    // static_data: (url: string) => fetchData(url),
    getUser,
    googleSignUp,
    joinBoard,
    leaderboard,
    logIn,
    myPaths,
    signOut,
    signUp,
    syncUntrackedWins,
    updateBoard,
    updateUser,
    userInfo,
  },
  ["game-of-threes"]
);
