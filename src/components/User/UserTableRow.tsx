import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  TableCell,
  TableRow,
} from "@mui/material";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import type { User } from "@typings/auth";
import UserFormDialog from "./UserFormDialog";
import { GeneralCustomButton } from "../ui/CustomComponents";

export default function UserTableRow({ user }: { user: User }) {
  const [isOpen, setIsOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const queryClient = useQueryClient();

  return (
    <>
      <TableRow
        key={user.userName}
        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
      >
        <TableCell component="th" scope="row">
          {user.id}
        </TableCell>
        <TableCell align="right">{user.userName}</TableCell>
        <TableCell align="right">{user.role}</TableCell>
        <TableCell align="right">
          <Stack
            direction={"row"}
            sx={{ alignItems: "center", justifyContent: "flex-end" }}
            gap={1}
          >
            <UserFormDialog type="EDIT" user={user} />
            <Stack
              onClick={() => setAlertOpen(true)}
              sx={{
                width: "35px",
                height: "35px",
                backgroundColor: "lightgray",
                borderRadius: "18px",
                cursor: "pointer",
                alignItems: "center",
                justifyContent: "center",
                transition: "all .5s",

                "&:hover": {
                  backgroundColor: "red",
                },
              }}
            >
              <DeleteForeverIcon
                fontSize="medium"
                sx={{
                  color: "white",
                }}
              />
            </Stack>
          </Stack>
        </TableCell>
      </TableRow>
      <Dialog
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "18px",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 800,
            fontSize: "30px",
            textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Confirm{" "}
          <span
            style={{
              backgroundImage: "linear-gradient(#12B97F, lightgreen)",
              color: "transparent",
              backgroundClip: "text",
            }}
          >
            Delete
          </span>
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you wish to delete this user from the database?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ margin: "10px", gap: "10px" }}>
          <Button
            onClick={() => setAlertOpen(false)}
            sx={{
              p: "10px 20px",
              fontSize: "18px",
              fontFamily: "'Inter', sans-serif",
              borderRadius: "16px",
              color: "#12B97F",

              "&:hover": {
                backgroundColor: "#F2FDF0",
              },
            }}
          >
            Cancel
          </Button>
          <GeneralCustomButton
            onClick={() => setAlertOpen(false)}
            sx={{ p: "10px 20px", borderRadius: "16px" }}
            type="submit"
          >
            Delete
          </GeneralCustomButton>
        </DialogActions>
      </Dialog>
    </>
  );
}
