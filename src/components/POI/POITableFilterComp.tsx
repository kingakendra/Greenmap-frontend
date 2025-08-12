import { Box, Button, Collapse, Stack, styled, TextField } from "@mui/material";
import { poiSearchStore } from "@store/poiSearchStore";
import React, { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userStore } from "@store/userStore";
import { getAllPOIS, getFilteredPOIS } from "@services/poiServices";
import { toast } from "react-toastify";
import {
  GeneralCustomButton,
  StyledLeftBorderedTextField,
  StyledTextField,
} from "@components/ui/CustomComponents";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useForm } from "react-hook-form";
import type { POI } from "@typings/poi";
import { concatSearchParams, countSearchParams } from "@utils/poi";

const POITableFilterComp = () => {
  const pageSize = poiSearchStore((state) => state.pageSize);
  const sort = poiSearchStore((state) => state.sort);
  const advancedOpen = poiSearchStore((state) => state.advancedOpen);
  const searchQuery = poiSearchStore((state) => state.searchQuery);
  const setPageSize = poiSearchStore((state) => state.setPageSize);
  const setSort = poiSearchStore((state) => state.setSort);
  const setAdvancedOpen = poiSearchStore((state) => state.setAdvancedOpen);
  const setQuery = poiSearchStore((state) => state.setQuery);

  const accessToken = userStore.getState().user?.accessToken!;
  const { register, handleSubmit, reset } = useForm<POI>({
    defaultValues: {
      name: "",
      category: "",
      subCategory: "",
      address: "",
      longitude: 0.0,
      latitude: 0.0,
      openingHours: "",
      phoneNumber: "",
      email: "",
      url: "",
      description: "",
    },
  });
  const queryClient = useQueryClient();

  const [sortOptions, setSortOptions] = useState({
    isOpen: false,
    label: "Sort",
  });

  const [orderOptions, setOrderOptions] = useState({
    isOpen: false,
    label: "Order",
  });

  const [pageOptionsOpen, setPageOptionsOpen] = useState(false);

  const [searchParams, setSearchParams] = useState<{
    sort: [string, string];
    pageSize: number;
    numOfFilters: number;
  }>({
    sort: sort,
    pageSize: pageSize,
    numOfFilters: 0,
  });

  const sortList = [
    { label: "ID", value: "Id" },
    { label: "Name", value: "name" },
    { label: "Category", value: "category" },
    { label: "Subcategory", value: "subCategory" },
    { label: "Description", value: "description" },
    { label: "Email", value: "email" },
    { label: "Phone", value: "phoneNumber" },
    { label: "Address", value: "address" },
    { label: "URL", value: "url" },
  ];

  const lengthList = [5, 10, 50];

  const orderList = [
    { label: "Ascending", value: "asc" },
    { label: "Descending", value: "desc" },
  ];

  // TODO: disabled, gomb nyomásra nyomja le

  // Submitnál lementem a storeba a queryt, aztán invalidálom a query key-t

  // Advanced search ha bezárja akkor clearelni vagy jelezni, hogy valami még van ott

  const mutation = useMutation({
    mutationFn: async (data: POI | null) => {
      setPageSize(searchParams.pageSize);
      setSort(searchParams.sort);
      if (data) {
        console.log(data);
        const query = concatSearchParams(data);
        const numOfFilters = countSearchParams(data);
        setSearchParams({ ...searchParams, numOfFilters });
        setQuery(query);
        getFilteredPOIS({
          accessToken,
          paginationProps: {
            size: searchParams.pageSize,
            sort: searchParams.sort,
          },
          searchQuery: query,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pois"] });
    },
    onError: (error) => {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong");
    },
  });

  async function onSubmit(data: POI) {
    mutation.mutate(data);
  }

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        width: "95vw",
        alignItems: "flex-end",
      }}
    >
      <Stack direction={"row"} gap={1}>
        <FilterOptionContainer sx={{ position: "relative" }}>
          <Stack
            sx={{
              position: "absolute",
              zIndex: 30,
              top: "-5px",
              left: "-5px",
              borderRadius: "100%",
              width: "23px",
              height: "23px",
              backgroundColor: "rgba(251, 96, 96, 1)",
              alignItems: "center",
              justifyContent: "center",
              display: searchParams.numOfFilters === 0 ? "none" : "flex",
            }}
          >
            {searchParams.numOfFilters != 0 && searchParams.numOfFilters}
          </Stack>
          <Stack
            onClick={() => setAdvancedOpen(!advancedOpen)}
            direction={"row"}
            sx={{
              width: advancedOpen ? "253px" : "40px",
              height: "40px",
              backgroundColor: "primary.main",
              borderRadius: "20px",
              cursor: "pointer",
              alignItems: "center",
              transition: "all .5s",
              overflow: "hidden",
              gap: "10px",
              position: "relative",

              "&:hover": {
                width: "253px",
              },
            }}
          >
            <KeyboardArrowDownIcon
              fontSize="large"
              sx={{
                position: "absolute",
                color: "white",
                transition: "all .5s",
                left: "2px",
                transform: advancedOpen
                  ? "translateY(150px)"
                  : "translateY(0px)",
              }}
            />
            <KeyboardArrowUpIcon
              fontSize="large"
              sx={{
                position: "absolute",
                color: "white",
                transition: "all .5s",
                left: "2px",
                transform: advancedOpen
                  ? "translateY(0px)"
                  : "translateY(-150px)",
              }}
            />
            <Box
              sx={{
                fontSize: "20px",
                color: "white",
                textTransform: "uppercase",
                paddingLeft: "40px",
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              Advanced search
            </Box>
          </Stack>
        </FilterOptionContainer>
        <FilterOptionContainer>
          <Stack direction={"row"}>
            <StyledLeftBorderedTextField
              label="Search by name"
              key="basicSearch"
              type="text"
              {...register("name")}
            />
            <Button
              type="submit"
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
            </Button>
          </Stack>
        </FilterOptionContainer>
        <FilterOptionContainer direction="row" $isPill>
          <FilterOption
            sx={{ cursor: "default", backgroundColor: "primary.main" }}
            borderRadius={"20px 0 0 20px"}
          >
            Items per page:
          </FilterOption>

          <Stack direction="column" sx={{ position: "relative" }}>
            <FilterOption
              onClick={() => setPageOptionsOpen((prev) => !prev)}
              borderRadius={pageOptionsOpen ? "0 20px 0 0" : "0 20px 20px 0"}
              sx={{
                width: "50px",
                padding: 0,
                backgroundColor: "primary.dark",
                "&:hover": { bgcolor: "primary.main" },
              }}
            >
              {searchParams.pageSize}
            </FilterOption>
            <Collapse in={pageOptionsOpen} timeout="auto" unmountOnExit>
              <Stack
                sx={{
                  width: "50px",
                  backgroundColor: "primary.dark",
                  borderRadius: "0 0 20px 20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                }}
              >
                {lengthList.map((item, i) => (
                  <FilterOption
                    key={item}
                    onClick={() => {
                      setSearchParams({ ...searchParams, pageSize: item });
                      setPageOptionsOpen(false);
                    }}
                    borderRadius={
                      i === lengthList.length - 1 ? "0 0 20px 20px" : ""
                    }
                    sx={{
                      backgroundColor: "primary.dark",
                      "&:hover": { bgcolor: "primary.main" },
                    }}
                  >
                    {item}
                  </FilterOption>
                ))}
              </Stack>
            </Collapse>
          </Stack>
        </FilterOptionContainer>

        <FilterOptionContainer direction="row" $isPill>
          <Stack
            direction="column"
            sx={{ position: "relative", width: "150px" }}
          >
            <FilterOption
              onClick={() =>
                setSortOptions((prev) => ({
                  ...sortOptions,
                  isOpen: !prev.isOpen,
                }))
              }
              borderRadius={sortOptions.isOpen ? "20px 0 0 0" : "20px 0 0 20px"}
              sx={{
                backgroundColor: "primary.dark",
                "&:hover": { bgcolor: "primary.main" },
              }}
            >
              {sortOptions.label}
            </FilterOption>

            <Collapse in={sortOptions.isOpen} timeout="auto" unmountOnExit>
              <Stack
                sx={{
                  backgroundColor: "primary.dark",
                  borderRadius: "0 0 20px 20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                }}
              >
                {sortList.map((item, i) => (
                  <FilterOption
                    sx={{
                      backgroundColor: "primary.dark",
                      "&:hover": { bgcolor: "primary.main" },
                    }}
                    key={item.value}
                    borderRadius={
                      i === sortList.length - 1 ? "0 0 20px 20px" : ""
                    }
                    onClick={() => {
                      setSearchParams({
                        ...searchParams,
                        sort: [item.value, searchParams.sort[1]],
                      });
                      setSortOptions({ label: item.label, isOpen: false });
                    }}
                  >
                    {item.label}
                  </FilterOption>
                ))}
              </Stack>
            </Collapse>
          </Stack>
          <Stack
            direction="column"
            sx={{ position: "relative", width: "150px" }}
          >
            <FilterOption
              sx={{
                backgroundColor: "primary.dark",
                "&:hover": { bgcolor: "primary.main" },
              }}
              onClick={() =>
                setOrderOptions((prev) => ({
                  ...orderOptions,
                  isOpen: !prev.isOpen,
                }))
              }
              borderRadius={
                orderOptions.isOpen ? "0 20px 0 0" : "0 20px 20px 0"
              }
            >
              {orderOptions.label}
            </FilterOption>

            <Collapse in={orderOptions.isOpen} timeout="auto" unmountOnExit>
              <Stack
                sx={{
                  backgroundColor: "primary.dark",
                  borderRadius: "0 0 20px 20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                }}
              >
                {orderList.map((item, i) => (
                  <FilterOption
                    sx={{
                      backgroundColor: "primary.dark",
                      "&:hover": { bgcolor: "primary.main" },
                    }}
                    key={item.value}
                    borderRadius={
                      i === orderList.length - 1 ? "0 0 20px 20px" : ""
                    }
                    onClick={() => {
                      setSearchParams({
                        ...searchParams,
                        sort: [searchParams.sort[0], item.value],
                      });
                      setOrderOptions({ label: item.label, isOpen: false });
                    }}
                  >
                    {item.label}
                  </FilterOption>
                ))}
              </Stack>
            </Collapse>
          </Stack>
        </FilterOptionContainer>
      </Stack>
      <Stack
        sx={{
          boxSizing: "border-box",
          overflow: "hidden",
          width: "95vw",
          height: advancedOpen ? "235px" : "0px",
          transition: "all .5s",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
          borderRadius: "16px",
          alignItems: "flex-end",
        }}
      >
        <Box
          sx={{
            gridTemplateColumns: "repeat(4, 1fr)",
            display: "grid",
            padding: "10px",
            width: "calc(100% - 20px)",
            gap: "15px",

            // 1. row: name, category, subcategory, address
            "& > :nth-child(1)": { gridColumn: "span 1" },
            "& > :nth-child(2)": { gridColumn: "span 1" },
            "& > :nth-child(3)": { gridColumn: "span 1" },
            "& > :nth-child(4)": { gridColumn: "span 1" },
            // 2. row: longitude, latitude, openingHours, phoneNumber
            "& > :nth-child(5)": { gridColumn: "span 1" },
            "& > :nth-child(6)": { gridColumn: "span 1" },
            "& > :nth-child(7)": { gridColumn: "span 1" },
            "& > :nth-child(8)": { gridColumn: "span 1" },
            // 3. row: email, url, description
            "& > :nth-child(9)": { gridColumn: "span 1" },
            "& > :nth-child(10)": { gridColumn: "span 1" },
            "& > :nth-child(11)": { gridColumn: "span 2" },

            // 4. row:
            "& > :nth-child(12)": { gridColumn: "span 3" },
            "& > :nth-child(13)": { gridColumn: "span 1" },
          }}
        >
          {/* 1. row */}
          <StyledTextField
            label="Category"
            type="text"
            {...register("category")}
          />
          <StyledTextField
            label="Subcategory"
            type="text"
            {...register("subCategory")}
          />

          {/* 2. row */}
          <StyledTextField
            label="Address"
            type="text"
            {...register("address")}
          />
          <StyledTextField
            label="Longitude"
            type="number"
            inputProps={{ step: "any" }}
            {...register("longitude")}
          />
          <StyledTextField
            label="Latitude"
            type="number"
            inputProps={{ step: "any" }}
            {...register("latitude")}
          />
          <StyledTextField
            label="Opening Hours"
            type="text"
            {...register("openingHours")}
          />

          {/* 3. row */}
          <StyledTextField
            label="Phone number"
            type="text"
            {...register("phoneNumber")}
          />
          <StyledTextField label="Email" type="email" {...register("email")} />
          <StyledTextField label="URL" type="text" {...register("url")} />

          {/* 4. row*/}
          <StyledTextField
            label="Description"
            type="text"
            {...register("description")}
          />

          <Box />
          <Box />
          <Box>
            <GeneralCustomButton
              type="submit"
              sx={{
                height: "40px",
                width: "150px",
                marginBottom: "30px",
                marginRight: "10px",
                backgroundColor: "primary.dark",
                "&:hover": { backgroundColor: "primary.main" },
              }}
            >
              Search
            </GeneralCustomButton>
            <GeneralCustomButton
              type="submit"
              onClick={() => reset()}
              sx={{
                height: "40px",
                width: "150px",
                marginBottom: "30px",
                marginRight: "10px",
                backgroundColor: "rgba(227, 48, 48, 1)",
              }}
            >
              Clear
            </GeneralCustomButton>
          </Box>
        </Box>
      </Stack>
    </Stack>
  );
};

export default POITableFilterComp;

const FilterOption = styled(Box, {
  shouldForwardProp: (prop) => !["borderRadius"].includes(prop as string),
})<{ borderRadius?: string }>(({ borderRadius }) => ({
  padding: "0 20px",
  cursor: "pointer",
  backgroundColor: "primary.dark",
  alignContent: "center",
  textAlign: "center",
  height: "40px",
  transition: "all 0.3s",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius,

  "&:hover": { backgroundColor: "primary.main" },
}));

const FilterOptionContainer = styled(Stack, {
  shouldForwardProp: (prop) => prop !== "$isPill",
})<{ $isPill?: boolean }>(({ $isPill }) => ({
  color: "white",
  fontWeight: 800,
  overflow: "visible",
  position: "relative",
  width: "fit-content",
  marginBottom: "16px",

  "& > :first-child": {
    borderRight: $isPill ? "3px solid white" : "none",
  },
}));
