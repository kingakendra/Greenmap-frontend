import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import type { POI } from "@typings/poi";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAllPOIS, getFilteredPOIS } from "@services/poiServices";
import { useQuery } from "@tanstack/react-query";
import { userStore } from "@store/userStore";
import POITableRow from "./POITableRow";
import { Box } from "@mui/material";
import { poiSearchStore } from "@store/poiSearchStore";

export default function POITable() {
  const currentUser = userStore.getState().user;
  const currentPage = poiSearchStore((state) => state.currentPage);
  const size = poiSearchStore((state) => state.pageSize);
  const sort = poiSearchStore((state) => state.sort);
  const searchQuery = poiSearchStore((state) => state.searchQuery);
  const advancedOpen = poiSearchStore((state) => state.advancedOpen);
  const setNumberOfPages = poiSearchStore.getState().setNumberOfPages;

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["pois"],
    queryFn: async () => {
      if (!currentUser?.accessToken) {
        throw new Error("Could not authenticate.");
      }
      if (searchQuery !== "") {
        return await getFilteredPOIS({
          accessToken: currentUser.accessToken,
          paginationProps: { page: currentPage - 1, size, sort },
          searchQuery,
        });
      } else {
        return await getAllPOIS({
          accessToken: currentUser.accessToken,
          paginationProps: { page: currentPage - 1, size, sort },
        });
      }
    },
    enabled: !!currentUser?.accessToken,
  });

  useEffect(() => {
    if (isError && error instanceof Error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  useEffect(() => {
    if (data?.numberOfPages) {
      setNumberOfPages(data.numberOfPages);
    }
  }, [data]);

  return isLoading ? (
    <p>Loading...</p>
  ) : data.pointOfInterests || data ? (
    <Box
      sx={{
        mt: advancedOpen ? "335px" : "85px",
        width: "95vw",
        mx: "auto",
        transition: "all .5s",
      }}
    >
      <TableContainer component={Paper}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell align="right">Name</TableCell>
              <TableCell align="right">Category</TableCell>
              <TableCell align="right">Subcategory</TableCell>
              <TableCell align="right">Description</TableCell>
              <TableCell align="right">Email</TableCell>
              <TableCell align="right">Phone number</TableCell>
              <TableCell align="right">Address</TableCell>
              <TableCell align="right">Longitude</TableCell>
              <TableCell align="right">Latitude</TableCell>
              <TableCell align="right">Opening hours</TableCell>
              <TableCell align="right">URL</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.pointOfInterests
              ? data?.pointOfInterests.map((row: POI) => (
                  <POITableRow poi={row} key={row.id} />
                ))
              : data.map((row: POI) => <POITableRow poi={row} key={row.id} />)}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  ) : (
    "Did not receive any data."
  );
}
