import { createClient } from "@/utils/supabase/static-props";

const supabase = createClient();

export const populateUserInfoTable = async () => {};

export const getUser = async () => {
  const { data, error } = await supabase.auth.getUser();
  // const { data, error } = await supabase.auth.getSession();

  console.log(data, error);
};
