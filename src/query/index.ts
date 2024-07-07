import {
  type QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
  QueryKey,
} from "@tanstack/react-query";

import { builder } from "./builder";
import { ls } from "@/utils";

const defaults = (qc: QueryClient, key?: QueryKey[]) => {
  const invalidate = (k: QueryKey) => {
    qc.invalidateQueries({ queryKey: k });
  };

  invalidate(builder.userInfo.get());
  invalidate(builder.getUser.get());
  invalidate(builder.leaderboard.get());

  key?.forEach((k) => {
    invalidate(k);
  });
};
// QUERIES
export function useMyInfo() {
  return useQuery({
    queryKey: builder.userInfo.get(),
    queryFn: builder.use().userInfo,
  });
}
export function useLeaderboard() {
  return useQuery({
    queryKey: builder.leaderboard.get(),
    queryFn: builder.use().leaderboard,
  });
}
export function useMyPaths() {
  return useQuery({
    queryKey: builder.myPaths.get(),
    queryFn: builder.use().myPaths,
  });
}
export function useGetUser() {
  return useQuery({
    queryKey: builder.getUser.get(),
    queryFn: builder.use().getUser,
  });
}

// MUTATION
export function useSignin(close: () => void) {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (data) => {
      // notif
      close();
      defaults(qc, [builder.myPaths.get()]);
    },
    onError: (err) => {
      console.log(err);
    },
    mutationFn: (details: AuthDetails) => builder.use().signUp(details),
  });
}
export function useLogin(close: () => void) {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (data) => {
      // notif
      defaults(qc, [builder.myPaths.get()]);
      close();
    },
    onError: (err) => {
      console.log(err);
    },
    mutationFn: (details: AuthDetails) => builder.use().logIn(details),
  });
}

export function useLogout(close: () => void) {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (data) => {
      // notif
      close();
      ls().remove("user_info");
      defaults(qc, [builder.myPaths.get()]);
    },
    onError: (err) => {
      console.log(err);
    },
    mutationFn: builder.use().signOut,
  });
}
export function useUpdateUser() {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (data) => {
      // notif
      defaults(qc, [builder.myPaths.get()]);
    },
    onError: (err) => {
      console.log(err);
    },
    mutationFn: (update: Record<string, any>) =>
      builder.use().updateUser(update),
  });
}
export function useUpdateBoard() {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (data) => {
      // notif
      defaults(qc);
    },
    onError: (err) => {
      console.log(err);
    },
    mutationFn: (count: number) => builder.use().updateBoard(count),
  });
}
export function useJoinBoard() {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (data) => {
      // notif
      defaults(qc);
    },
    onError: (err) => {
      console.log(err);
    },
    mutationFn: (data: LeaderboardRow) => builder.use().joinBoard(data),
  });
}
