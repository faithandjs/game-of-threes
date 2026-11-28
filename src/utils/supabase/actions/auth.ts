import { supabase } from "./client";

export const googleSignUp = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      // supabase-js picks the session up from the URL when it lands back here
      redirectTo: window.location.origin + window.location.pathname,
    },
  });
  if (error) throw new Error(error.message);
};

export const logIn = async ({ email, password }: AuthDetails) => {
  const { error, data } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    let message = "Error occured😕";
    if (error.message === "Email not confirmed") {
      message = `Check your mail for confirmation email🤚🏾`;
    }
    if (error.message === "Invalid login credentials") {
      message = `Confirm your credentials before re-attempt🤚🏾`;
    }
    throw new Error(message);
  }
  // joining the leaderboard happens in <Layout /> once the session exists
  return data;
};

export const signUp = async ({ email, password, name }: AuthDetails) => {
  const { error, data } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name: name?.trim() || undefined } },
  });

  if (error) {
    let message = error.message || "Error occured😕";
    if (error.message === "Email rate limit exceeded") {
      message = `${error.message}, 😅, check your mail for confirmation email`;
    }
    throw new Error(message);
  }
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(`${error.message}, still logged in`);
  }
};

export const updateUser = async (update: Record<string, any>) => {
  const {
    data: { user },
    error,
  } = await supabase.auth.updateUser(update);
  if (user) return user;
  throw new Error(`${error?.message}`);
};

export const getUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (user) return user;
  throw new Error(`${error?.message}`);
};
