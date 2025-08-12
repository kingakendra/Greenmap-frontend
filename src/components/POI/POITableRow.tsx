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
import type { POI } from "@typings/poi";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import POIFormDialog from "./POIFormDialog";
import { GeneralCustomButton } from "../ui/CustomComponents";
import { toast } from "react-toastify";
import { userStore } from "@store/userStore";
import { deletePOI } from "@services/poiServices";

const POITableRow = ({ poi }: { poi: POI }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const queryClient = useQueryClient();

  const accessToken = userStore.getState().user?.accessToken!;

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deletePOI({ id, accessToken }),
    onSuccess: (result) => {
      toast.success(result);
      queryClient.invalidateQueries({ queryKey: ["pois"] });
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
    onSettled: () => setIsOpen(false),
  });

  async function handleDelete(data: number) {
    deleteMutation.mutate(data);
  }

  return (
    <>
      <TableRow
        key={poi.name}
        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
      >
        <TableCell component="th" scope="row">
          {poi.id}
        </TableCell>
        <TableCell align="right">{poi.name}</TableCell>
        <TableCell align="right">{poi.category}</TableCell>
        <TableCell align="right">{poi.subCategory}</TableCell>
        <TableCell align="right">{poi.description}</TableCell>
        <TableCell align="right">{poi.email}</TableCell>
        <TableCell align="right">{poi.phoneNumber}</TableCell>
        <TableCell align="right">{poi.address}</TableCell>
        <TableCell align="right">{poi.longitude}</TableCell>
        <TableCell align="right">{poi.latitude}</TableCell>
        <TableCell align="right">{poi.openingHours}</TableCell>
        <TableCell align="right">{poi.url}</TableCell>
        <TableCell align="right">
          <Stack direction={"row"} sx={{ alignItems: "center" }} gap={1}>
            <POIFormDialog type="EDIT" poi={poi} />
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
            Are you sure you wish to delete this point of interest from the
            database?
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
            onClick={() => {
              handleDelete(poi.id);
              setAlertOpen(false);
            }}
            sx={{ p: "10px 20px", borderRadius: "16px" }}
            type="submit"
          >
            Delete
          </GeneralCustomButton>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default POITableRow;
