import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Box, Grid, Stack, Typography, useTheme } from "@mui/material";
import { useForm } from "react-hook-form";
import type { POI } from "@typings/poi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addPOI, updatePOI } from "@services/poiServices";
import { toast } from "react-toastify";
import { userStore } from "@store/userStore";
import { GeneralCustomButton } from "../ui/CustomComponents";

export default function POIFormDialog({
  type,
  poi,
  style,
  origin,
}: {
  type: "ADD" | "EDIT";
  poi?: POI;
  style?: { position: string; top: string; right: string };
  origin?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const currentUser = userStore.getState().user;
  const accessToken = currentUser?.accessToken!;
  const theme = useTheme();

  const { register, handleSubmit, reset } = useForm<POI>({
    defaultValues: poi ?? {
      name: "",
      category: "",
      subCategory: "",
      address: "",
      longitude: 0.0,
      latitude: 0.0,
      openingHours: "",
      phoneNumber: "",
      email: origin === "map" ? currentUser?.email! : "",
      url: "",
      description: "",
    },
  });
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: (data: POI) => addPOI({ poi: data, accessToken }),
    onSuccess: () => {
      toast.success("POI added");
      setOpen(false);
      reset();
      queryClient.invalidateQueries({ queryKey: ["pois"] });
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  const editMutation = useMutation({
    mutationFn: (data: POI) =>
      updatePOI({ poi: data, id: poi?.id, accessToken }),
    onSuccess: () => {
      toast.success("POI data changed");
      setOpen(false);
      reset();
      queryClient.invalidateQueries({ queryKey: ["pois"] });
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  async function onSubmit(data: POI) {
    type === "ADD" ? addMutation.mutate(data) : editMutation.mutate(data);
  }

  return (
    <Box>
      {type === "ADD" ? (
        <Stack
          onClick={() => setOpen(true)}
          direction={"row"}
          sx={{
            ...style,
            width: "40px",
            height: "40px",
            backgroundColor: "primary.main",
            borderRadius: "20px",
            cursor: "pointer",
            alignItems: "center",
            transition: "all .5s",
            overflow: "hidden",
            gap: "10px",
            zIndex: 100,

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
              width: "80vw",
              maxWidth: "none",
              minHeight: "fit-content",
              maxHeight: "80vh",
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
            Point of Interest
          </DialogTitle>
          <DialogContent>
            <Box
              display="grid"
              gap={2}
              gridTemplateColumns="repeat(4, 1fr)"
              sx={{
                paddingTop: "10px",

                // 1. row: name, category, subcategory
                "& > :nth-child(1)": { gridColumn: "span 2" },
                "& > :nth-child(2)": { gridColumn: "span 1" },
                "& > :nth-child(3)": { gridColumn: "span 1" },
                // 2. row: address, longitude, latitude, openingHours
                "& > :nth-child(4)": { gridColumn: "span 1" },
                "& > :nth-child(5)": { gridColumn: "span 1" },
                "& > :nth-child(6)": { gridColumn: "span 1" },
                "& > :nth-child(7)": { gridColumn: "span 1" },
                // 3. row: phoneNumber, email, url
                "& > :nth-child(8)": { gridColumn: "span 1" },
                "& > :nth-child(9)": { gridColumn: "span 1" },
                "& > :nth-child(10)": { gridColumn: "span 2" },
                // 4-5. row: description - whole length
                "& > :nth-child(11)": {
                  gridColumn: "1 / span 4",
                  gridRow: "span 2",
                },
              }}
            >
              {/* 1. row */}
              <TextField
                label="Name"
                type="text"
                required
                {...register("name", { required: "Name is required" })}
              />
              <TextField
                label="Category"
                type="text"
                required
                {...register("category", { required: "Category is required" })}
              />
              <TextField
                label="Subcategory"
                type="text"
                required
                {...register("subCategory", {
                  required: "Subcategory is required",
                })}
              />

              {/* 2. row */}
              <TextField
                label="Address"
                type="text"
                required
                {...register("address", { required: "Address is required" })}
              />
              <TextField
                label="Longitude"
                type="number"
                inputProps={{ step: "any" }}
                required
                {...register("longitude", {
                  required: "Longitude is required",
                  valueAsNumber: true,
                })}
              />
              <TextField
                label="Latitude"
                type="number"
                inputProps={{ step: "any" }}
                required
                {...register("latitude", {
                  required: "Latitude is required",
                  valueAsNumber: true,
                })}
              />
              <TextField
                label="Opening Hours"
                type="text"
                required
                {...register("openingHours", {
                  required: "Opening hours is required",
                })}
              />

              {/* 3. row */}
              <TextField
                label="Phone number"
                type="text"
                required
                {...register("phoneNumber", {
                  required: "Phone number is required",
                })}
              />
              <TextField
                label="Email"
                type="email"
                disabled={origin === "map" && true}
                required
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
              />
              <TextField
                label="URL"
                type="text"
                required
                {...register("url", { required: "URL is required" })}
              />

              {/* 4-5. row: description */}
              <TextField
                label="Description"
                type="text"
                multiline
                rows={4}
                required
                {...register("description", {
                  required: "Description is required",
                })}
                fullWidth
              />
            </Box>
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
              onClick={() => {
                setOpen(false);
              }}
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
    </Box>
  );
}
