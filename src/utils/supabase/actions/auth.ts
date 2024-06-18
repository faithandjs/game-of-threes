import { createClient } from "@/utils/supabase/static-props";
import { joinBoard } from ".";
import { ls } from "@/utils";

const supabase = createClient();

// const myID = () => ({
//   set: (id: string, name: string = "my-id") => localStorage.setItem(name, id),
//   get: (name: string = "my-id") => localStorage.getItem(name),
// });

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

  joinBoard({
    display_name: details.email.split("@")[0],
    plays_per_day: 100,
    user_id: data.user.id,
    wins: 0,
  });
  // myID().set(data.user.id);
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

  if (data.user) {
    joinBoard({
      display_name: details.email.split("@")[0],
      plays_per_day: 100,
      user_id: data.user.id,
      wins: 0,
    });
    // myID().set(data.user.id);
  }
  return true;
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  ls().remove("user_info");
};

export const updateUser = async (update: Record<string, any>) => {
  const { data, error } = await supabase.auth.updateUser(update);
};

export const getUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (user) {
    return user;
  }
};
