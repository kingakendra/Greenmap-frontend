import type { User } from "@typings/auth";

// ------------- GET ALL USERS -------------

export async function getAllUsers(accessToken: string): Promise<User[]> {
  const res = await fetch("/api/users", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (res.ok) {
    const users = await res.json();
    return users;
  } else {
    throw new Error("Could not fetch users.");
  }
}

// ------------- GET USER BY EMAIL -------------

export async function fetchUserByEmail({
  email,
  accessToken,
}: {
  email: string;
  accessToken: string;
}) {
  const res = await fetch(`/api/users/${email}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.json();
  }
}

// ------------- UPDATE USER -------------

export async function updateUser({
  user,
  accessToken,
}: {
  user: User;
  accessToken: string;
}) {
  const res = await fetch("/api/users", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    method: "PUT",
    body: JSON.stringify({ userName: user.userName, roles: user.role }),
  });

  if (!res.ok) {
    throw new Error("Error while trying to update user");
  }
}

// ------------- DELETE USER -------------

export async function deleteUser({
  email,
  accessToken,
}: {
  email: string;
  accessToken: string;
}) {
  const res = await fetch(`/api/users/${email}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Error while trying to delete user");
  }
}
