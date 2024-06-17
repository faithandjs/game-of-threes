import { createClient } from "@/utils/supabase/static-props";
import { logIn, signOut, signUp, updateUser, userInfo } from "./auth";
const supabase = createClient();

export const populateUserInfoTable = async () => {};

export const getUser = async () => {
  const { data, error } = await supabase.auth.getUser();
  // const { data, error } = await supabase.auth.getSession();

  console.log(data, error);
};

export const updateBoard = async () => {
  const user_id = "your_user_id_here"; // Replace with your actual user_id
  // supabase.auth.admin.getUserById();
  // const { data, error } = await supabase
  //   .from("leaderboard")
  //   .update({ wins: supabase.sql("wins + 1") }) // Increment wins by 1
  //   .eq("user_id", user_id) // Filter by your user_id
  //   .single();
};
export const joinBoard = async () => {
  const { data, error } = await supabase
    .from("leaderboard")
    .insert([{ some_column: "someValue", other_column: "otherValue" }])
    .select();
};

export const searchTable = async (search: string) => {
  let { data: leaderboard, error } = await supabase
    .from("leaderboard")
    .select("*")
    // Filters
    .ilike("display_name", search.trim());
};

export { logIn, signOut, signUp, updateUser, userInfo };
