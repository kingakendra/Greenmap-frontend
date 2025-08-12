// components/POIPopup.tsx
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";
import type { POI } from "@typings/poi";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useState } from "react";
import { GeneralCustomButton } from "@components/ui/CustomComponents";
import { toast } from "react-toastify";
import { userStore } from "@store/userStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePOI } from "@services/poiServices";
import POIFormDialog from "./POIFormDialog";
import CancelIcon from "@mui/icons-material/Cancel";

const POIPopup = ({ poi, onClose }: { poi: POI; onClose: () => void }) => {
  const [alertOpen, setAlertOpen] = useState(false);
  const queryClient = useQueryClient();

  const currentUser = userStore.getState().user;
  const accessToken = currentUser?.accessToken!;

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
    // onSettled: () => setIsOpen(false),
  });

  async function handleDelete(data: number) {
    deleteMutation.mutate(data);
  }

  return (
    <Box sx={{ fontFamily: "'Inter', sans-serif" }}>
      <CancelIcon
        onClick={() => onClose()}
        sx={{
          position: "absolute",
          right: "10px",
          top: "10px",
          color: "#82e390",
          transition: "all .3s",
          cursor: "pointer",

          "&:hover": { color: "#12B97F" },
        }}
      />
      <Typography variant="h6" sx={{ fontWeight: 700 }} m={0}>
        {poi.name}
      </Typography>
      <Typography variant="body2">{poi.category}</Typography>
      <Typography variant="body2">{poi.address}</Typography>
      {currentUser && currentUser.email === poi.email && (
        <Stack
          direction={"row"}
          sx={{
            width: "100%",
            justifyContent: "flex-end",
            gap: "12px",
            marginTop: "12px",
          }}
        >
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
      )}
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
    </Box>
  );
};

export default POIPopup;
