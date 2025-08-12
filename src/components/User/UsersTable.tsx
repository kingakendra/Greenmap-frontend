import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { userStore } from "@store/userStore";
import { Box } from "@mui/material";
import { poiSearchStore } from "@store/poiSearchStore";
import { getAllUsers } from "@services/adminServices";
import type { User } from "@typings/auth";
import UserTableRow from "./UserTableRow";

export default function UsersTable() {
  const currentUser = userStore.getState().user;
  const { pageSize, sort } = poiSearchStore.getState();

  const [paginationProps, setPaginationProps] = useState({
    page: 0,
    size: pageSize,
    sort: sort,
  });

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!currentUser?.accessToken) {
        throw new Error("Could not authenticate.");
      }
      return await getAllUsers(currentUser.accessToken);
    },
    enabled: !!currentUser?.accessToken,
  });

  useEffect(() => {
    if (isError && error instanceof Error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  return isLoading ? (
    <p>Loading...</p>
  ) : data ? (
    <Box sx={{ mt: "85px", width: "95vw", mx: "auto" }}>
      <TableContainer component={Paper}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell align="right">Username</TableCell>
              <TableCell align="right">Role</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row: User) => (
              <UserTableRow user={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  ) : (
    "Did not receive any users."
  );
}
