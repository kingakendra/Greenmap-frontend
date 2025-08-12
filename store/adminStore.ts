import { create } from "zustand";
import type { User } from "@typings/auth";

interface AdminState {
  users: User[] | [];
  //fetchUsers: () => Promise<void>;
}

export const adminStore = create<AdminState>((set) => ({
  users: [],
  /* fetchUsers: async () => {
    try {
      const user = userStore((state) => state.user);
      const res = await fetch("/api/users", {
        headers: { Authorization: `Bearer ${user?.accessToken}` },
      });
      if (!res.ok) throw new Error("Fetch error");
      const data: User[] = await res.json();
      set({ users: data });
    } catch (error) {
      console.error("Failed to fetch users:", error);
      set({ users: [] });
    }
  }, */
}));

// export const setUsers = (users: User[]) => adminStore.setState({ users });
