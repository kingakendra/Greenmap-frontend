import { Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { userRegister } from "@services/authServices";
import {
  GeneralCustomButton,
  StyledAuthTextField,
} from "../ui/CustomComponents";
import { userStore } from "@store/userStore";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";

const RegisterForm = () => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<{
    userName: string;
    password: string;
  }>();

  const mutation = useMutation({
    mutationFn: (data: { userName: string; password: string }) =>
      userRegister(data),
    onSuccess: (result, variables) => {
      // TODO: handle email if decided to keep it in global state
      console.log(result);
      userStore.getState().stateLogin({
        accessToken: result.token,
        userName: variables.userName,
        role: result.role,
      });
      navigate({ to: "/profile" });
      toast.success("Account created");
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
    <Stack gap={3} component="form" onSubmit={handleSubmit(onSubmit)}>
      <StyledAuthTextField
        label="Username"
        type="text"
        {...register("userName", {
          required: "userName is required",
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
        sx={{
          bgcolor: "primary.main",
          "&:hover": { bgcolor: "primary.light" },
        }}
        type="submit"
      >
        Create account
      </GeneralCustomButton>
    </Stack>
  );
};

export default RegisterForm;
