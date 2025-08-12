import { useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import type { User } from "@typings/auth";
import { deleteUser, updateUser } from "@services/adminServices";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { GeneralCustomButton } from "../ui/CustomComponents";
import { toast } from "react-toastify";
import { userStore } from "@store/userStore";
import { useMutation } from "@tanstack/react-query";

const UserCard = ({ user }: { user: User }) => {
  const [isOpen, setIsOpen] = useState(false);

  const methods = useForm<User>({
    defaultValues: {
      email: user.email,
      role: user.role,
    },
  });

  const { register, handleSubmit, control } = methods;
  // TODO: Again, handle this checking differently?
  const accessToken = userStore.getState().user?.accessToken!;

  const updateMutation = useMutation({
    mutationFn: (data: User) => updateUser({ user: data, accessToken }),
    onSuccess: () => toast.success("User updated succesfully"),
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
    onSettled: () => setIsOpen(false),
  });

  const deleteMutation = useMutation({
    mutationFn: (email: string) => deleteUser({ email, accessToken }),
    onSuccess: () => toast.success("User deleted succesfully"),
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
    onSettled: () => setIsOpen(false),
  });

  async function onSubmit(data: User) {
    updateMutation.mutate(data);
  }

  async function handleDelete(email: string) {
    deleteMutation.mutate(email);
  }

  return (
    <Stack direction={"row"} alignItems={"center"} gap={2}>
      <p>{user.email}</p>
      <EditIcon style={{ cursor: "pointer" }} onClick={() => setIsOpen(true)} />
      {isOpen && (
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2} width={"450px"}>
              <FormControl fullWidth>
                <InputLabel id="role-label">Role</InputLabel>
                <Controller
                  name="role"
                  control={control}
                  render={({ field }) => (
                    <Select {...field} labelId="role-label" label="Role">
                      <MenuItem value="USER">User</MenuItem>
                      <MenuItem value="ADMIN">Admin</MenuItem>
                    </Select>
                  )}
                />
              </FormControl>
              <GeneralCustomButton type="submit">
                Submit changes
              </GeneralCustomButton>
              <button onClick={() => setIsOpen(false)}>Close</button>
            </Stack>
          </form>
        </FormProvider>
      )}
      <DeleteForeverIcon
        style={{ cursor: "pointer" }}
        onClick={() => handleDelete(user.email)}
      />
    </Stack>
  );
};

export default UserCard;
