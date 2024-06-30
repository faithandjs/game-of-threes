import { createClient } from "@/utils/supabase/base/static-props";
import {
  logIn,
  signOut,
  signUp,
  updateUser,
  getUser,
  googleSignUp,
} from "./auth";
import { ls } from "@/utils";
const supabase = createClient();

export const leaderboard = async () => {
  const { data, error } = await supabase.from("leaderboard").select();

  return data?.sort(
    (a: Leaderboard, b: Leaderboard) => b.wins - a.wins
  ) as Leaderboard[];
};

export const userInfo = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (user) {
    const { data, error } = await supabase
      .from("leaderboard")
      .select("*")
      .eq("user_id", user.id)
      .single();
    if (data) {
      return data;
    } else {
      console.log(error?.message);
      return;
    }
  }
  if (error) {
    console.log(error.message);
    throw new Error("Couldn't get user");
  }
  return;
};

export const updateBoard = async (count: number) => {
  const data = await userInfo();
  const untrackedWins = ls().get("untracked-win");

  ls().set("loss-streak", 0);
  if (data) {
    const { data: updateData, error: updateError } = await supabase
      .from("leaderboard")
      .update({ wins: data.wins + count })
      .eq("user_id", data.user_id);

    if (updateError) {
      console.error("Error updating wins:", updateError);
    } else {
      console.log("Updated wins:", updateData);
    }
    ls().set("untracked-win", 0);
  } else {
    ls().set("untracked-win", untrackedWins + 1);
  }
};

export const joinBoard = async ({
  user_id,
  display_name,
  plays_per_day,
  wins,
}: LeaderboardRow) => {
  const exists = await userInfo();
  if (!exists) {
    const { data, error } = await supabase.from("leaderboard").insert([
      {
        user_id,
        display_name,
        plays_per_day,
        wins,
      },
    ]);

    if (error) {
      console.error("Error adding new row:", error);
      throw new Error("Couldn't join board");
    } else {
      console.log("New row added:", data);
    }
  }
};

// add to leaderboard
export const searchTable = async (search: string) => {
  let { data: leaderboard, error } = await supabase
    .from("leaderboard")
    .select("*")
    .ilike("display_name", search.trim());
};

export { logIn, signOut, signUp, updateUser, getUser, googleSignUp };
