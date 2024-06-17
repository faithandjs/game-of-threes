import { createClient } from "@/utils/supabase/static-props";

const supabase = createClient();

const myID = () => ({
  set: (id: string) => localStorage.setItem("my-id", id),
  get: () => localStorage.getItem("my-id"),
});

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
  myID().set(data.user.id);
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
  data.user && myID().set(data.user.id);
  return true;
}
export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
};

export const updateUser = async (update: Record<string, any>) => {
  const { data, error } = await supabase.auth.updateUser(update);
  console.log(data);
  //    return true logic
};

export const userInfo = async () => {
  const id = myID().get();
  console.log(id);
  let info = {};
  if (id) {
    supabase.auth.admin
      .getUserById(id)
      .then((res) => {
        console.log(res);
      })
      .catch((e) => {
        console.log(e);
      });
  }
};
