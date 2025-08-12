import { Box, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { userForgotPassword } from "@services/authServices";
import {
  GeneralCustomButton,
  StyledAuthTextField,
} from "../ui/CustomComponents";
import { toast } from "react-toastify";
import { useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";

const ForgotPasswordForm = () => {
  const { register, handleSubmit } = useForm<{ email: string }>();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data: { email: string }) => userForgotPassword(data.email),
    onSuccess: (result) => {
      navigate({ to: "/auth" });
      toast.success(result);
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong!");
    },
  });

  async function onSubmit(data: { email: string }) {
    mutation.mutate(data);
  }

  return (
    <Stack gap={3} component="form" onSubmit={handleSubmit(onSubmit)}>
      <StyledAuthTextField
        label="Email"
        type="email"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email address",
          },
        })}
      />
      <GeneralCustomButton
        type="submit"
        sx={{
          bgcolor: "primary.main",
          "&:hover": { bgcolor: "primary.light" },
        }}
      >
        Request new password
      </GeneralCustomButton>
    </Stack>
  );
};

export default ForgotPasswordForm;
