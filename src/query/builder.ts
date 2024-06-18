import {
  getPaths,
  leaderboard,
  logIn,
  myPaths,
  signOut,
  userInfo,
} from "@/utils";
import { createBuilder } from "@ibnlanre/builder";

// const fetcher = async (
//   query: string,
//   variables: Record<string, any> = {},
//   filter: (data: any) => any = (el) => el
// ) => {
//   const resp = await strapi.post(
//     "",
//     { query, variables },
//     {
//       headers: {
//         Authorization: `Bearer ${process.env.NEXT_PUBLIC_STRAPI_TOKEN}`,
//       },
//     }
//   );

//   return filter(resp.data);
// };

export const builder = createBuilder(
  {
    // static_data: (url: string) => fetchData(url),
    // leadership: () => fetcher(leadership),
    // my_paths: myPaths,
    // get_paths: getPaths,
    my_info: userInfo,
    leaderboard,
    sign_out: signOut,
    logIn,
  },
  ["game-of-threes"]
);
