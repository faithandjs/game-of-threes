import { createClient } from "@/utils/supabase/static-props";

const supabase = createClient();

export async function logIn(details: AuthDetails) {
  const { error, data } = await supabase.auth.signInWithPassword(details);
  if (error) {
    const msg = error.message;
    if (msg === "Email not confirmed") {
      console.log(msg, "🤚🏾, check your mail for confirmation email");
    }
    if (msg === "Invalid login credentials") {
      console.log(msg, "🤚🏾, confirm your credentials before re-attempt");
    }
    return false;
  }

  console.log(data.user, data.weakPassword, "success!");
  return true;
}

export async function signUp(details: AuthDetails) {
  const { error, data } = await supabase.auth.signUp(details);
  if (error) {
    const msg = error.message;
    if (msg === "Email rate limit exceeded") {
      console.log(msg, "😅, check your mail for confirmation email"); // confirm
    }
    // if (msg === "Invalid login credentials") {
    //   console.log(msg, "🤚🏾, confirm your credentials before re-attempt");
    // }
    return;
  }
  console.log(data.user, "success! check email for verification");
  return true;
}

export const populateUserInfoTable = async () => {};

export const getUser = async () => {
  const { data, error } = await supabase.auth.getUser();
  // const { data, error } = await supabase.auth.getSession();

  console.log(data, error);
};
