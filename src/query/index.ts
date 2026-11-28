import {
  type QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
  QueryKey,
} from "@tanstack/react-query";

import { builder } from "./builder";
import { ls } from "@/utils";
import { notif } from "@/utils/notification";

const defaults = (qc: QueryClient, key?: QueryKey[]) => {
  const invalidate = (k: QueryKey) => {
    qc.invalidateQueries({ queryKey: k });
  };

  invalidate(builder.userInfo.get());
  invalidate(builder.getUser.get());
  invalidate(builder.leaderboard.get());
  invalidate(builder.myPaths.get());

  key?.forEach((k) => {
    invalidate(k);
  });
};

const onError = (err: Error) => notif.error(err.message);

// QUERIES
// "who is signed in" checks fail when logged out, retrying only delays the UI
export function useMyInfo() {
  return useQuery({
    queryKey: builder.userInfo.get(),
    queryFn: builder.use().userInfo,
    retry: false,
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
    retry: false,
  });
}

// MUTATION
export function useSignin(close: () => void) {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (data) => {
      close();
      if (data.session) {
        notif.success("You're in, go win something");
      } else {
        notif.info("Check your mail to confirm your account🤚🏾", "almost there");
      }
      defaults(qc);
    },
    onError,
    mutationFn: (details: AuthDetails) => builder.use().signUp(details),
  });
}
export function useLogin(close: () => void) {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: () => {
      notif.success("Welcome back");
      defaults(qc);
      close();
    },
    onError,
    mutationFn: (details: AuthDetails) => builder.use().logIn(details),
  });
}

export function useGoogleLogin() {
  return useMutation({
    onError,
    mutationFn: builder.use().googleSignUp,
  });
}

export function useLogout(close: () => void) {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: () => {
      close();
      ls().remove("user_info");
      notif.info("Logged out, see you soon");
      defaults(qc);
    },
    onError,
    mutationFn: builder.use().signOut,
  });
}
export function useUpdateUser() {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: () => {
      defaults(qc);
    },
    onError,
    mutationFn: (update: Record<string, any>) =>
      builder.use().updateUser(update),
  });
}
export function useUpdateBoard() {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: () => {
      defaults(qc);
    },
    onError,
    mutationFn: (count: number) => builder.use().updateBoard(count),
  });
}
export function useSyncUntrackedWins() {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: (count) => {
      if (count) {
        notif.success(
          `${count} win${count > 1 ? "s" : ""} from earlier added to the board`
        );
      }
      defaults(qc);
    },
    onError,
    mutationFn: builder.use().syncUntrackedWins,
  });
}
export function useJoinBoard() {
  const qc = useQueryClient();

  return useMutation({
    onSuccess: () => {
      defaults(qc);
    },
    onError,
    mutationFn: (data: LeaderboardRow) => builder.use().joinBoard(data),
  });
}
