import { Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { userLogin } from "@services/authServices";
import { useNavigate } from "@tanstack/react-router";
import { userStore } from "@store/userStore";
import {
  GeneralCustomButton,
  StyledAuthTextField,
  StyledTextField,
} from "../ui/CustomComponents";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";

const LoginForm = () => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<{
    userName: string;
    password: string;
  }>();

  const mutation = useMutation({
    mutationFn: (data: { userName: string; password: string }) =>
      userLogin(data),
    onSuccess: (result, variables) => {
      // TODO: handle email if decided to keep it in global state
      userStore.getState().stateLogin({
        accessToken: result.token,
        userName: variables.userName,
        role: result.role,
      });
      navigate({ to: "/profile" });
      toast.success("Logged in succesfully");
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  async function onSubmit(data: { userName: string; password: string }) {
    mutation.mutate(data);
  }

  return (
    <Stack
      gap={3}
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        transition: "all .3s",
      }}
    >
      <StyledAuthTextField
        label="Username"
        type="text"
        {...register("userName", {
          required: "Email is required",
          /* pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email address",
          }, */
        })}
      />
      <StyledAuthTextField
        label="Password"
        type="password"
        {...register("password", { required: "Password is required" })}
      />
      <GeneralCustomButton
        type="submit"
        sx={{
          bgcolor: "primary.main",
          color: "white",
          "&:hover": {
            bgcolor: "primary.light",
          },
        }}
      >
        Log in to your account
      </GeneralCustomButton>
    </Stack>
  );
};

export default LoginForm;
