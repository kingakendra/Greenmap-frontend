// ------------- LOGIN -------------

export async function userLogin(data: { userName: string; password: string }) {
  const res = await fetch("/api/auth/authenticate", {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    const responseData = await res.json();
    return responseData;
  }
}

// ------------- REGISTER -------------

export async function userRegister(data: {
  userName: string;
  password: string;
}) {
  const res = await fetch("/api/auth/register", {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    const responseData = await res.json();
    return responseData;
  }
}

// ------------- CHANGE PASSWORD -------------

export async function userChangePassword({
  newPassword,
  accessToken,
}: {
  newPassword: string;
  accessToken: string;
}) {
  const res = await fetch(
    `/api/auth/changePassword?newPassword=${newPassword}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      method: "POST",
    }
  );

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.text();
  }
}

// ------------- FORGOT PASSWORD -------------

export async function userForgotPassword(email: string) {
  const res = await fetch(`/api/auth/forgotPassword?email=${email}`, {
    method: "POST",
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.text();
  }
}

// ------------- RESET PASSWORD -------------

export async function userResetPassword({
  newPassword,
  resetPasswordToken,
}: {
  newPassword: string;
  resetPasswordToken: string;
}) {
  const res = await fetch(
    `/api/auth/resetPassword?passwordResetTokenString=${resetPasswordToken}&newPassword=${newPassword}`,
    {
      method: "POST",
    }
  );

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.text();
  }
}
