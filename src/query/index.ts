import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { builder } from "./builder";

// export function useFetchQuickLinks(email: string) {
//   return useQuery({
//     queryKey: builder.quick_links.getting.get(email),
//     queryFn: () => builder.use().quick_links.getting(email),
//   });
// }

// export function useMyPaths() {
//   return useQuery({
//     queryKey: builder.my_paths.get(),
//     queryFn: builder.use().my_paths,
//   });
// }
// export function useGetPaths() {
//   return useQuery({
//     queryKey: builder.get_paths.get(),
//     queryFn: builder.use().get_paths,
//   });
// }
export function useMyInfo() {
  return useQuery({
    queryKey: builder.my_info.get(),
    queryFn: builder.use().my_info,
  });
}
export function useLeaderboard() {
  return useQuery({
    queryKey: builder.leaderboard.get(),
    queryFn: builder.use().leaderboard,
  });
}
export function useLogin() {
  return useMutation({
    mutationKey: builder.logIn.get(),
    mutationFn: (details: AuthDetails) => builder.use().logIn(details),
  });
}
export function useLogout() {
  return useMutation({
    mutationKey: builder.sign_out.get(),
    mutationFn: builder.use().sign_out,
  });
}
