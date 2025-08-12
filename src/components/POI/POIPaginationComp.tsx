import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import Stack from "@mui/material/Stack";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllPOIS } from "@services/poiServices";
import { poiSearchStore } from "@store/poiSearchStore";
import { userStore } from "@store/userStore";
import { toast } from "react-toastify";
import { styled, useTheme } from "@mui/material";

export default function POIPaginationComp() {
  const theme = useTheme();
  const { setCurrentPage } = poiSearchStore.getState();
  const numberOfPages = poiSearchStore((state) => state.numberOfPages);
  const currentPage = poiSearchStore((state) => state.currentPage);
  const pageSize = poiSearchStore((state) => state.pageSize);
  const sort = poiSearchStore((state) => state.sort);
  const accessToken = userStore.getState().user?.accessToken!;
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () =>
      getAllPOIS({
        accessToken,
        paginationProps: { size: pageSize, sort, page: currentPage - 1 },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pois"] });
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  const handleSearch = async (pageNumber: number) => {
    setCurrentPage(pageNumber);
    await mutation.mutateAsync();
  };

  return (
    <Stack
      sx={{ width: "95vw", mx: "auto", mt: "20px", alignItems: "flex-end" }}
    >
      <Stack spacing={2} sx={{ width: "fit-content" }}>
        {numberOfPages > 0 && (
          <StyledPagination
            count={numberOfPages}
            page={currentPage}
            onChange={(_, value) => handleSearch(value)}
            renderItem={(item) => (
              <PaginationItem
                slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
                {...item}
              />
            )}
          />
        )}
      </Stack>
    </Stack>
  );
}

const StyledPagination = styled(Pagination)(({ theme }) => ({
  "& .MuiPaginationItem-root": {
    color: `${theme.palette.text.primary}`,
    fontWeight: 800,
    fontFamily: "'Inter', sans-serif",
    transition: "all 0.3s ease",
    border: "1px solid transparent",
    backgroundColor: `${theme.palette.background.paper}`,
    "&:hover": {
      backgroundColor: `${theme.palette.primary.dark}`,
      color: "white",
    },
  },
  "& .Mui-selected": {
    color: "white",
    backgroundColor: `${theme.palette.primary.dark} !important`,
    "&:hover": {
      backgroundColor: `${theme.palette.primary.main} !important`,
    },
  },
  "& .MuiPaginationItem-previousNext": {
    color: `${theme.palette.primary.main}`,
    backgroundColor: "transparent",
    "&:hover": {
      backgroundColor: `${theme.palette.primary.dark}`,
      color: "white",
    },
  },
}));
