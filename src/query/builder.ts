import {
  getUser,
  joinBoard,
  leaderboard,
  logIn,
  myPaths,
  signOut,
  signUp,
  updateBoard,
  updateUser,
  userInfo,
} from "@/utils";
import { createBuilder } from "@ibnlanre/builder";

export const builder = createBuilder(
  {
    // static_data: (url: string) => fetchData(url),
    getUser,
    joinBoard,
    leaderboard,
    logIn,
    myPaths,
    signOut,
    signUp,
    updateBoard,
    updateUser,
    userInfo,
  },
  ["game-of-threes"]
);
