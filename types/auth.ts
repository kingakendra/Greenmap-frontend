export type User = {
  id?: number;
  //email: string;
  userName: string;
  accessToken?: string;
  role?: "ADMIN" | "USER";
  passwordResetToken?: string;
};

export interface AuthFormData {
  email: string;
  password: string;
}

export interface NewPasswordFormData {
  newPassword: string;
}
