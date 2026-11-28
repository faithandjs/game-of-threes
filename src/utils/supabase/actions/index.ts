import {
  logIn,
  signOut,
  signUp,
  updateUser,
  getUser,
  googleSignUp,
} from "./auth";
import { supabase } from "./client";
import { ls } from "@/utils";

export const leaderboard = async () => {
  const { data, error } = await supabase
    .from("leaderboard")
    .select()
    .order("wins", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as Leaderboard[];
};

/**
 * The signed-in user's leaderboard row.
 * Throws when nobody is signed in, resolves `null` when signed in but not on the board yet.
 */
export const userInfo = async (): Promise<Leaderboard | null> => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(error?.message ?? "Couldn't get user");
  }

  const { data, error: rowError } = await supabase
    .from("leaderboard")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (rowError) throw new Error(rowError.message);
  return data;
};

export const updateBoard = async (count: number) => {
  ls().set("loss-streak", 0);

  let data: Leaderboard | null = null;
  try {
    data = await userInfo();
  } catch {
    // not signed in
  }

  if (!data) {
    // keep the win locally, it's added to the board after login
    ls().set("untracked-win", ls().get("untracked-win") + count);
    return;
  }

  const { error } = await supabase
    .from("leaderboard")
    .update({ wins: data.wins + count })
    .eq("user_id", data.user_id);

  if (error) throw new Error("Couldn't save your win");
};

/** Moves wins earned while logged out onto the signed-in user's row. */
export const syncUntrackedWins = async () => {
  const untracked = ls().get("untracked-win");
  if (!untracked) return 0;
  // clear first so a double call can't count them twice
  ls().set("untracked-win", 0);
  try {
    await updateBoard(untracked);
  } catch (e) {
    ls().set("untracked-win", ls().get("untracked-win") + untracked);
    throw e;
  }
  return untracked as number;
};

export const joinBoard = async ({
  user_id,
  display_name,
  plays_per_day,
  wins,
}: LeaderboardRow) => {
  const exists = await userInfo();
  if (exists) return;

  const { error } = await supabase
    .from("leaderboard")
    .insert([{ user_id, display_name, plays_per_day, wins }]);

  if (error) throw new Error("Couldn't join board");
};

export const searchTable = async (search: string) => {
  const { data, error } = await supabase
    .from("leaderboard")
    .select("*")
    .ilike("display_name", `%${search.trim()}%`);
  if (error) throw new Error(error.message);
  return data as Leaderboard[];
};

export { logIn, signOut, signUp, updateUser, getUser, googleSignUp };
