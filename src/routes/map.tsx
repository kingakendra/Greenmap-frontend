import { createFileRoute, redirect } from "@tanstack/react-router";
import { userStore } from "@store/userStore";
import { Box, Stack, Typography, useTheme } from "@mui/material";
import ReactDOM from "react-dom/client";
import { useRef, useEffect } from "react";
import mapboxgl, { Map } from "mapbox-gl";
import { toast } from "react-toastify";
import { getAllPOIS } from "@services/poiServices";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { poiSearchStore } from "@store/poiSearchStore";
import type { POI } from "@typings/poi";
import POIPopup from "@components/POI/POIPopup";
import { queryClient } from "../../lib/queryClient";
import POIFormDialog from "@components/POI/POIFormDialog";

export const Route = createFileRoute("/map")({
  loader: () => {
    const user = userStore.getState().user;
    if (!user) {
      throw redirect({
        to: "/auth",
      });
    }
  },
  component: MapPage,
});

function MapPage() {
  const theme = useTheme();
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  function createPopup(poi: POI) {
    const popupNode = document.createElement("div");
    popupNode.style.fontFamily = "'Inter', sans-serif";
    const popupInstance = new mapboxgl.Popup({
      offset: 25,
      closeButton: false,
    });

    ReactDOM.createRoot(popupNode).render(
      <QueryClientProvider client={queryClient}>
        <POIPopup poi={poi} onClose={() => popupInstance.remove()} />
      </QueryClientProvider>
    );

    return popupInstance.setDOMContent(popupNode);
  }

  const currentUser = userStore.getState().user;
  const page = poiSearchStore((state) => state.currentPage);
  // const size = poiSearchStore((state) => state.pageSize);
  const sort = poiSearchStore((state) => state.sort);

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["pois"],
    queryFn: async () => {
      if (!currentUser?.accessToken) {
        throw new Error("Could not authenticate.");
      }
      return await getAllPOIS({
        accessToken: currentUser.accessToken,
        paginationProps: { page: page - 1, size: 100, sort },
      });
    },
    enabled: !!currentUser?.accessToken,
  });

  useEffect(() => {
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_KEY;

    if (mapContainerRef.current) {
      mapRef.current = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: "mapbox://styles/mapbox/streets-v11",
        center: [19.0402, 47.4979],
        zoom: 8,
      });

      mapRef.current.once("load", () => {
        if (data?.pointOfInterests?.length) {
          const tis = data.pointOfInterests.find(
            (poi: POI) => poi.name === "TIS Hungary"
          );
          if (tis) {
            mapRef.current?.flyTo({
              center: [tis.longitude!, tis.latitude!],
              zoom: 18,
            });
          }
        }
      });
    }

    if (isError && error instanceof Error) {
      toast.error(error.message);
    }

    return () => {
      mapRef.current?.remove();
    };
  }, [isError, error]);

  const markersRef = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current || !data?.pointOfInterests) return;
    console.log(data);

    // Clear old markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Add new markers
    data.pointOfInterests.forEach((poi: POI) => {
      const marker = new mapboxgl.Marker()
        .setLngLat([poi.longitude!, poi.latitude!])
        .setPopup(createPopup(poi))
        .addTo(mapRef.current!);

      markersRef.current.push(marker);
    });
  }, [data]);

  return (
    <Stack sx={{ mx: "auto" }}>
      <Stack
        direction={"row"}
        sx={{
          position: "fixed",
          top: "15px",
          left: "2.5vw",
          height: "59px",
          px: "20px",
          alignItems: "center",
          textAlign: "center",
          borderRadius: "20px",
          zIndex: 30,
          color: "text.primary",
          backgroundColor: "background.paper",
          backdropFilter: "blur(4px)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontWeight: 800,
            fontSize: "40px",
            fontFamily: "'Inter', sans-serif",
            mx: "auto",
            textTransform: "uppercase",
          }}
        >
          poi{" "}
          <Typography
            sx={{
              background: theme.custom.gradientText,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              transition: "all .3s",
              display: "inline-block",
              fontWeight: 800,
              fontSize: "inherit",
              paddingTop: "1px",
              fontFamily: "inherit",
            }}
          >
            map
          </Typography>
        </Typography>
      </Stack>
      <Stack sx={{ width: "100vw", height: "100vh" }}>
        <div
          id="map-container"
          ref={mapContainerRef}
          style={{ width: "100%", height: "100%" }}
        />
      </Stack>
      <POIFormDialog
        type="ADD"
        style={{ position: "absolute", top: "28px", right: "140px" }}
        origin="map"
      />
    </Stack>
  );
}
