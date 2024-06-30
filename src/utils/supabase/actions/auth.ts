import { createClient } from "@/utils/supabase/base/static-props";
import { joinBoard } from ".";
import { useRouter } from "next/router";

const supabase = createClient();

export const googleSignUp = async () => {
  const { data } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.host}/api/auth`,
    },
  });
};

export const logIn = async (details: AuthDetails) => {
  const { error, data } = await supabase.auth.signInWithPassword(details);
  if (error) {
    console.log(error);
    let message = "Error occured😕";
    const msg = error.message;
    if (msg === "Email not confirmed") {
      message = `Check your mail for confirmation email🤚🏾`;
    }
    if (msg === "Invalid login credentials") {
      message = `Confirm your credentials before re-attempt🤚🏾`;
    }

    throw new Error(message);
  }

  joinBoard({
    display_name: details.email.split("@")[0],
    plays_per_day: 100,
    user_id: data.user.id,
    wins: 0,
  });
  return data;
};

export const signUp = async (details: AuthDetails) => {
  const { error, data } = await supabase.auth.signUp(details);

  if (error) {
    console.log(error);
    let message = "Error occured😕";
    const msg = error.message;
    if (msg === "Email rate limit exceeded") {
      message = `${msg}, 😅, check your mail for confirmation email`;
    }
    throw new Error(message);
  }

  console.log(data.user, "success! check email for verification");

  if (data.user) {
    joinBoard({
      display_name: details.email.split("@")[0],
      plays_per_day: 100,
      user_id: data.user.id,
      wins: 0,
    });
    return data;
  }
  return true;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.log(error);
    throw new Error(`${error.message}, still logged in`);
  }
};

export const updateUser = async (update: Record<string, any>) => {
  const {
    data: { user },
    error,
  } = await supabase.auth.updateUser(update);
  if (user) {
    return user;
  } else {
    console.log(error);
    throw new Error(`${error?.message}`);
  }
};

export const getUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (user) {
    return user;
  } else {
    console.log(error);
    throw new Error(`${error?.message}`);
  }
};
