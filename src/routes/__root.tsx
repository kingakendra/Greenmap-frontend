import {
  createRootRoute,
  Link,
  Outlet,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Box, Collapse, Stack, styled, useTheme } from "@mui/material";
import { userStore } from "@store/userStore";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export const NavbarSections = {
  HOME: "HOME",
  AUTH: "AUTH",
  PROFILE: "PROFILE",
  ADMIN: "ADMIN",
  POIS: "POIS",
  DASHBOARD: "DASHBOARD",
  MAP: "MAP",
} as const;
export type NavbarSections = keyof typeof NavbarSections;

export const Route = createRootRoute({
  component: () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const user = userStore((state) => state.user);
    const pathname = useRouterState({
      select: (state) => state.location.pathname,
    });

    const [adminOpen, setAdminOpen] = useState(false);

    const [navbarSliderPosition, setNavbarSliderPosition] =
      useState<NavbarSections>(NavbarSections.HOME);

    useEffect(() => {
      if (pathname === "/") setNavbarSliderPosition(NavbarSections.HOME);
      else if (pathname.startsWith("/auth"))
        setNavbarSliderPosition(NavbarSections.AUTH);
      else if (pathname.startsWith("/profile"))
        setNavbarSliderPosition(NavbarSections.PROFILE);
      else if (
        pathname.startsWith("/pois") ||
        pathname.startsWith("/admin") ||
        pathname.startsWith("/dashboard")
      )
        setNavbarSliderPosition(NavbarSections.ADMIN);
      else if (pathname.startsWith("/map"))
        setNavbarSliderPosition(NavbarSections.MAP);
      else setNavbarSliderPosition(NavbarSections.HOME);
    }, [pathname]);

    const handleNavbarEvent = (navbarSection: NavbarSections) => {
      setNavbarSliderPosition(navbarSection);
      setAdminOpen(false);
    };

    const handleLogout = () => {
      userStore.getState().stateLogout();
      navigate({ to: "/" });
      toast.success("Logged out");
    };

    return (
      <Stack
        sx={{
          bgcolor: "background.default",
          minHeight: "100vh",
          justifyContent: "flex-start",
          transition: "all .3s",
        }}
      >
        <NavbarCompContainer>
          <NavbarComp
            sx={{ bgcolor: "background.paper", color: "text.primary" }}
          >
            <LinkItemComp
              sx={{
                "&:hover": { bgcolor: "primary.dark", color: "white" },
                "&:active": {
                  "&:hover": { bgcolor: "primary.main" },
                },
              }}
              to="/"
              onClick={() => handleNavbarEvent(NavbarSections.HOME)}
            >
              Home
            </LinkItemComp>

            {!user ? (
              <LinkItemComp
                sx={{
                  "&:hover": { bgcolor: "primary.dark", color: "white" },
                  "&:active": {
                    "&:hover": { bgcolor: "primary.main" },
                  },
                }}
                to="/auth"
                onClick={() => setNavbarSliderPosition(NavbarSections.AUTH)}
              >
                Login
              </LinkItemComp>
            ) : (
              <>
                <LinkItemComp
                  sx={{
                    "&:hover": { bgcolor: "primary.dark", color: "white" },
                    "&:active": {
                      "&:hover": { bgcolor: "primary.main" },
                    },
                  }}
                  to="/profile"
                  onClick={() => handleNavbarEvent(NavbarSections.PROFILE)}
                >
                  Profile
                </LinkItemComp>
                <LinkItemComp
                  sx={{
                    "&:hover": { bgcolor: "primary.dark", color: "white" },
                    "&:active": {
                      "&:hover": { bgcolor: "primary.main" },
                    },
                  }}
                  to="/map"
                  onClick={() => handleNavbarEvent(NavbarSections.MAP)}
                >
                  Map
                </LinkItemComp>
                {user?.role === "ADMIN" && (
                  <Stack sx={{ position: "relative" }}>
                    <FakeLinkItem
                      onClick={() => setAdminOpen((prev) => !prev)}
                      sx={{
                        color:
                          navbarSliderPosition === "ADMIN"
                            ? "white"
                            : "text.primary",
                        "&:hover": { backgroundColor: "primary.dark" },
                      }}
                    >
                      Admin
                    </FakeLinkItem>

                    <Dropdown in={adminOpen} timeout="auto" unmountOnExit>
                      <DropdownLinkContainer
                        sx={{ bgcolor: "background.paper" }}
                      >
                        <LinkItemComp
                          to="/pois"
                          sx={{
                            width: "100%",
                            backgroundColor: pathname.startsWith("/pois")
                              ? "primary.main"
                              : "transparent",
                            "&:hover": {
                              bgcolor: "primary.dark",
                              color: "white",
                            },
                            "&:active": {
                              "&:hover": { bgcolor: "primary.main" },
                            },
                          }}
                          onClick={() =>
                            handleNavbarEvent(NavbarSections.ADMIN)
                          }
                        >
                          POIS
                        </LinkItemComp>
                        <LinkItemComp
                          to="/admin"
                          sx={{
                            width: "100%",
                            backgroundColor: pathname.startsWith("/admin")
                              ? "primary.main"
                              : "transparent",
                            "&:hover": {
                              bgcolor: "primary.dark",
                              color: "white",
                            },
                            "&:active": {
                              "&:hover": { bgcolor: "primary.main" },
                            },
                          }}
                          onClick={() =>
                            handleNavbarEvent(NavbarSections.ADMIN)
                          }
                        >
                          Users
                        </LinkItemComp>
                        <LinkItemComp
                          to="/dashboard"
                          sx={{
                            width: "100%",
                            backgroundColor: pathname.startsWith("/dashboard")
                              ? "primary.main"
                              : "transparent",
                            "&:hover": {
                              bgcolor: "primary.dark",
                              color: "white",
                            },
                            "&:active": {
                              "&:hover": { bgcolor: "primary.main" },
                            },
                          }}
                          onClick={() =>
                            handleNavbarEvent(NavbarSections.ADMIN)
                          }
                        >
                          Dashboard
                        </LinkItemComp>
                      </DropdownLinkContainer>
                    </Dropdown>
                  </Stack>
                )}
                <Stack
                  sx={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: "45px",
                    height: "45px",
                    borderRadius: "17px",
                    color: "primary.main",
                    cursor: "pointer",

                    "&:hover": {
                      bgcolor: "primary.dark",
                      color: "white",
                      transition: "all .3s",
                    },
                  }}
                >
                  <ExitToAppIcon
                    sx={{
                      fontWeight: 600,
                      fontSize: "22px",
                    }}
                    onClick={() => handleLogout()}
                  />
                </Stack>
              </>
            )}
            <SliderBackground
              sx={{
                bgcolor: "primary.main",
                "&:hover": { bgcolor: "primary.light" },
              }}
              left={
                navbarSliderPosition === "HOME"
                  ? "7px"
                  : navbarSliderPosition === "AUTH" ||
                    navbarSliderPosition === "PROFILE"
                  ? "137px"
                  : navbarSliderPosition === "MAP"
                  ? "267px"
                  : navbarSliderPosition === "ADMIN"
                  ? "397px"
                  : "7px"
              }
            />
          </NavbarComp>
        </NavbarCompContainer>
        <Outlet />
        <TanStackRouterDevtools />
      </Stack>
    );
  },
});

interface SliderProps {
  left: string;
}

const LinkItemComp = styled(Link)({
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "22px",
  width: "100px",
  alignContent: "center",
  textAlign: "center",
  height: "45px",
  backgroundColor: "transparent",
  zIndex: 10,
  borderRadius: "17px",
  transition: "all .3s",
  color: "inherit",

  "&.active": {
    fontWeight: 700,
    color: "white",
  },
});

const Dropdown = styled(Collapse)({
  position: "absolute",
  top: "65px",
  left: "-35px",
  zIndex: 20,
  borderRadius: "20px",
  overflow: "hidden",
  boxShadow: "0 2px 15px rgba(0,0,0,0.15)",
  backgroundColor: "rgba(255, 255, 255, 0.35)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
});

const DropdownLinkContainer = styled(Stack)({
  width: "150px",
  padding: "7px",
  backgroundColor: "transparent",
  gap: "7px",
});

const FakeLinkItem = styled(Box)({
  textDecoration: "none",
  color: "black",
  fontWeight: 600,
  fontSize: "22px",
  width: "100px",
  alignContent: "center",
  textAlign: "center",
  height: "45px",
  backgroundColor: "transparent",
  zIndex: 10,
  borderRadius: "14px",
  transition: "all .3s",
  cursor: "pointer",
});

const NavbarCompContainer = styled(Box)({
  position: "fixed",
  top: "15px",
  width: "60vw",
  left: "20vw",
  zIndex: 40,
});

const NavbarComp = styled(Stack)({
  flexDirection: "row",
  width: "fit-content",
  margin: "auto",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  gap: "30px",
  borderRadius: "25px",
  backdropFilter: "blur(4px)",
  padding: "7px",
  boxShadow: "0 4px 24px -3px rgba(0, 0, 0, 0.18)",
});

const SliderBackground = styled(Box, {
  shouldForwardProp: (prop) => !["left"].includes(prop as string),
})<SliderProps>(({ left }) => ({
  position: "absolute",
  transition: "all .5s",
  width: "100px",
  height: "45px",
  borderRadius: "17px",
  WebkitBackdropFilter: "blur(10px)", // Safari támogatás
  left,
}));
