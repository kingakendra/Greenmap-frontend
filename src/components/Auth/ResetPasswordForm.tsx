import { Button, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { userResetPassword } from "@services/authServices";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { StyledAuthTextField } from "@components/ui/CustomComponents";

const ResetPasswordForm = () => {
  const { register, handleSubmit } = useForm<{ newPassword: string }>();

  // TODO: Switch to non-hardcoded solution once I know how to handle token sending.
  const resetPasswordToken = "a2ffecdc-0a2d-4fa6-82f9-ac72f15214ff";

  const mutation = useMutation({
    mutationFn: (data: { newPassword: string }) =>
      userResetPassword({
        newPassword: data.newPassword,
        resetPasswordToken,
      }),
    onSuccess: (result) => {
      toast.success(result);
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong!");
    },
  });

  async function onSubmit(data: { newPassword: string }) {
    mutation.mutate(data);
  }

  return (
    <Stack gap={3} component="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Reset Password</h2>

      <StyledAuthTextField
        label="New password"
        type="password"
        {...register("newPassword", { required: "Password is required" })}
      />

      <Button type="submit" variant="contained" color="primary">
        Submit
      </Button>
    </Stack>
  );
};

export default ResetPasswordForm;
