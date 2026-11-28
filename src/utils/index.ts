import SB_API from "@/utils/supabase/base/api";
import { createClient as SBCreateClientComponent } from "@/utils/supabase/base/component";
import { createClient as SBCreateClientServer } from "@/utils/supabase/base/server-props";
import { createClient as SBCreateClientStatic } from "@/utils/supabase/base/static-props";
import {
  getUser,
  googleSignUp,
  joinBoard,
  leaderboard,
  logIn,
  searchTable,
  signOut,
  signUp,
  syncUntrackedWins,
  updateBoard,
  updateUser,
  userInfo,
} from "@/utils/supabase/actions";
import {
  almostMessages,
  getGameMessage,
  loseMessages,
  winMessages,
} from "@/utils/messages";
import { type PathKey, getPaths, paths, myPaths } from "@/utils/paths";
import { animations } from "@/utils/animations";

export {
  almostMessages,
  animations,
  getGameMessage,
  getPaths,
  getUser,
  googleSignUp,
  joinBoard,
  leaderboard,
  logIn,
  loseMessages,
  myPaths,
  paths,
  searchTable,
  SB_API,
  SBCreateClientComponent,
  SBCreateClientServer,
  SBCreateClientStatic,
  signOut,
  signUp,
  syncUntrackedWins,
  updateBoard,
  updateUser,
  userInfo,
  winMessages,
  type PathKey,
};

export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const ls = () => {
  return {
    get: (name: string, fall?: any) =>
      localStorage.getItem(name)
        ? JSON.parse(localStorage.getItem(name)!)
        : fall ?? 0,
    set: (name: string, value: any) => {
      localStorage.setItem(name, JSON.stringify(value));
    },
    remove: (name: string) => localStorage.removeItem(name),
  };
};
