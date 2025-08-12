import { fetchUserByEmail } from "@services/adminServices";
import type { User } from "@typings/auth";
import { Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userStore } from "@store/userStore";
import { StyledLeftBorderedTextField } from "@components/ui/CustomComponents";

const UserByEmail = () => {
  const { register, handleSubmit } = useForm<{ email: string }>();
  const [user, setUser] = useState<User | null>(null);
  const currentUser = userStore.getState().user;
  // const queryClient = useQueryClient();

  // TODO: I have forced typescript to not give an error if the token is undefined, but this should not matter
  // in the future, as only admins with tokens will be able to access this component anyways.
  const mutation = useMutation({
    mutationFn: (email: string) =>
      fetchUserByEmail({ email, accessToken: currentUser?.accessToken! }),
    onSuccess: (result) => {
      toast.success("User found");
      setUser(result);

      // TODO: handle resetting of list with the found user
      //queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  async function onSubmit(data: { email: string }) {
    mutation.mutate(data.email);
  }

  return (
    <Stack component="form" direction={"row"} onSubmit={handleSubmit(onSubmit)}>
      <StyledLeftBorderedTextField
        label="Search user by email"
        type="email"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email address",
          },
        })}
      />
      <Stack
        sx={{
          width: "40px",
          height: "40px",
          backgroundColor: "primary.dark",
          borderRadius: "0 20px 20px 0",
          cursor: "pointer",
          alignItems: "center",
          justifyContent: "center",
          transition: "all .3s",

          "&:hover": {
            backgroundColor: "primary.main",
          },
        }}
      >
        <SearchIcon
          fontSize="medium"
          sx={{
            color: "white",
          }}
        />
      </Stack>
    </Stack>
  );
};

export default UserByEmail;
