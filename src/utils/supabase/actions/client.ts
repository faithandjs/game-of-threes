import { createClient } from "@/utils/supabase/base/static-props";

// One shared client for the browser. Creating several causes
// "Multiple GoTrueClient instances" warnings and auth state getting out of sync.
export const supabase = createClient();
