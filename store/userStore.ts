import { create } from "zustand";
import type { SnackbarProps } from "@typings/general";
import type { User } from "@typings/auth";

interface UserState {
  user: User | null;
  snackbarProps: SnackbarProps;
  stateLogin: (user: User) => void;
  stateLogout: () => void;
  stateResetPassword: (passwordResetToken: string) => void;
  setSnackbarProps: (snackbarProps: SnackbarProps) => void;
}

export const userStore = create<UserState>((set) => ({
  user: null,
  snackbarProps: { message: "", isOpen: false, type: null },
  // TODO?: After thinking it through, storing user email might actually be pointless, should I refactor to only storing access token?
  stateLogin: (user) => set({ user }),
  stateLogout: () => set({ user: null }),
  stateResetPassword: (passwordResetToken) =>
    set((state) => {
      if (!state.user) return {};
      return {
        user: {
          ...state.user,
          passwordResetToken,
        },
      };
    }),
  setSnackbarProps: (snackbarProps) => set({ snackbarProps }),
}));
