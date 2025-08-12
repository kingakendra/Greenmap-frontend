import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import {
  Box,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { useForm } from "react-hook-form";
import type { POI } from "@typings/poi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addPOI } from "@services/poiServices";
import { toast } from "react-toastify";
import { userStore } from "@store/userStore";
import { GeneralCustomButton } from "../ui/CustomComponents";
import type { User } from "@typings/auth";
import { updateUser } from "@services/adminServices";

export default function UserFormDialog({
  type,
  user,
}: {
  type: "ADD" | "EDIT";
  user?: User;
}) {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const { register, handleSubmit, reset } = useForm<User>();
  const queryClient = useQueryClient();
  const accessToken = userStore.getState().user?.accessToken!;

  const mutation = useMutation({
    mutationFn: (data: User) => updateUser({ user: data, accessToken }),
    onSuccess: () => {
      toast.success(`User ${type === "ADD" ? "added" : "updated"}`);
      setOpen(false);
      reset();
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  async function onSubmit(data: User) {
    mutation.mutate(data);
  }

  return (
    <>
      {type === "ADD" ? (
        <Stack
          onClick={() => setOpen(true)}
          direction={"row"}
          sx={{
            width: "40px",
            height: "40px",
            backgroundColor: "#12B97F",
            borderRadius: "20px",
            cursor: "pointer",
            alignItems: "center",
            transition: "all .5s",
            overflow: "hidden",
            gap: "10px",

            "&:hover": {
              width: "103px",
            },
          }}
        >
          <AddIcon
            fontSize="large"
            sx={{
              color: "white",
              paddingLeft: "3px",
            }}
          />
          <Box
            sx={{
              fontSize: "20px",
              color: "white",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            Add
          </Box>
        </Stack>
      ) : (
        <Stack
          onClick={() => setOpen(true)}
          sx={{
            width: "35px",
            height: "35px",
            backgroundColor: "primary.dark",
            borderRadius: "18px",
            cursor: "pointer",
            alignItems: "center",
            justifyContent: "center",
            transition: "all .3s",

            "&:hover": {
              backgroundColor: "primary.main",
            },
          }}
        >
          <EditIcon
            fontSize="small"
            sx={{
              color: "white",
            }}
          />
        </Stack>
      )}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: "40vw",
              maxWidth: "none",
              height: "50vh",
              maxHeight: "none",
              borderRadius: "18px",
            },
          },
        }}
      >
        <Stack gap={1} component="form" onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle
            sx={{
              fontWeight: 800,
              fontSize: "30px",
              textTransform: "uppercase",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <span
              style={{
                background: theme.custom.gradientText,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                transition: "all .3s",
                display: "inline-block",
                fontWeight: 800,
                paddingTop: "1px",
                fontFamily: "inherit",
              }}
            >
              {type === "ADD" ? "Add " : "Edit "}
            </span>{" "}
            User
          </DialogTitle>
          <DialogContent>
            <Stack
              gap={2}
              sx={{
                paddingTop: "10px",
              }}
            >
              <TextField
                label="Username"
                type="text"
                defaultValue={user?.userName}
                required
                {...register("userName", { required: "Username is required" })}
              />
              <InputLabel id="role-label">Role</InputLabel>
              <Select
                labelId="role-label"
                label="Role"
                defaultValue={user?.role || ""}
                {...register("role", {
                  required: "Role is required",
                })}
              >
                <MenuItem value="ADMIN">Admin</MenuItem>
                <MenuItem value="USER">User</MenuItem>
              </Select>
            </Stack>
          </DialogContent>

          <DialogActions sx={{ margin: "10px", gap: "10px" }}>
            <Button
              onClick={() => setOpen(false)}
              sx={{
                p: "10px 20px",
                fontSize: "18px",
                fontFamily: "'Inter', sans-serif",
                borderRadius: "16px",
                color: "primary.main",
                transition: "all .3s",

                "&:hover": {
                  backgroundColor: "primary.dark",
                  color: "white",
                },
              }}
            >
              Cancel
            </Button>
            <GeneralCustomButton
              onClick={() => setOpen(false)}
              sx={{
                p: "10px 20px",
                borderRadius: "16px",
                color: "white",
                bgcolor: "primary.dark",
                "&:hover": { bgcolor: "primary.main" },
              }}
              type="submit"
            >
              Submit
            </GeneralCustomButton>
          </DialogActions>
        </Stack>
      </Dialog>
    </>
  );
}
