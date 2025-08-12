import { Button, Stack, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "@tanstack/react-router";
import { userChangePassword } from "@services/authServices";
import { useMutation } from "@tanstack/react-query";
import { userStore } from "@store/userStore";
import { StyledAuthTextField } from "@components/ui/CustomComponents";

const ChangePasswordForm = () => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<{ newPassword: string }>();

  const accessToken = userStore.getState().user?.accessToken!;

  const mutation = useMutation({
    mutationFn: (data: { newPassword: string }) =>
      userChangePassword({ newPassword: data.newPassword, accessToken }),
    onSuccess: (result) => {
      navigate({ to: "/profile" });
      toast.success(result);
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  async function onSubmit(data: { newPassword: string }) {
    mutation.mutate(data);
  }

  return (
    <Stack
      gap={3}
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ width: "500px" }}
    >
      <Typography
        sx={{
          color: "text.primary",
          fontFamily: "inherit",
          fontSize: "30px",
          fontWeight: 600,
        }}
      >
        Change Password
      </Typography>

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

export default ChangePasswordForm;
