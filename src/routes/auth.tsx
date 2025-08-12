import { Box, Stack, styled, Typography, useTheme } from "@mui/material";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import LoginForm from "@components/Auth/LoginForm";
import RegisterForm from "@components/Auth/RegisterForm";
import ForgotPasswordForm from "@components/Auth/ForgotPasswordForm";
import { userStore } from "@store/userStore";
import { CustomCenteredFlexBox } from "../components/ui/CustomComponents";

type AuthState = "LOGIN_FORM" | "REGISTER_FORM" | "FORGOT_PW_FORM";

export const Route = createFileRoute("/auth")({
  loader: () => {
    const user = userStore.getState().user;
    if (user) {
      throw redirect({
        to: "/profile",
      });
    }
  },
  component: AuthPage,
});

function AuthPage() {
  const [authState, setAuthState] = useState<AuthState>("LOGIN_FORM");
  const theme = useTheme();

  return (
    <Box
      sx={{
        width: 500,
        mx: "auto",
        bgcolor: "background.default",
        transition: "all .3s",
        pt: "130px",
      }}
    >
      <Box
        position={"relative"}
        overflow={"hidden"}
        textAlign={"center"}
        height={"100px"}
      >
        <AuthHeader
          position={"relative"}
          width="150px"
          paddingRight="60px"
          display={authState !== "FORGOT_PW_FORM" ? "flex" : "none"}
        >
          <p
            style={{
              color: theme.palette.text.primary,
              transition: "all .3s",
              fontWeight: 800,
              fontSize: "45px",
              paddingTop: "1px",
            }}
          >
            SIGN
          </p>
          <ChangingHeaderComp
            transform={
              authState === "LOGIN_FORM"
                ? "translateY(0px)"
                : "translateY(150px)"
            }
            sx={{
              background: theme.custom.gradientText,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            IN
          </ChangingHeaderComp>
          <ChangingHeaderComp
            transform={
              authState === "REGISTER_FORM"
                ? "translateY(0px)"
                : "translateY(-150px)"
            }
            sx={{
              background: theme.custom.gradientText,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            UP
          </ChangingHeaderComp>
        </AuthHeader>
        <Stack
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            top: 0,
            left: authState !== "FORGOT_PW_FORM" ? -1000 : 0,
            transition: "all .7s",
          }}
        >
          <AuthHeader
            width="fit-content"
            paddingRight="0px"
            sx={{ color: "text.primary" }}
          >
            Forgot password
          </AuthHeader>
        </Stack>
      </Box>
      <Box>
        {authState === "LOGIN_FORM" ? (
          <LoginForm />
        ) : authState === "REGISTER_FORM" ? (
          <RegisterForm />
        ) : (
          <ForgotPasswordForm />
        )}
      </Box>
      {authState !== "FORGOT_PW_FORM" && (
        <Stack
          sx={{
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            marginTop: 2,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <AuthSubtitleComp
            transform={
              authState === "LOGIN_FORM"
                ? "translateY(0px)"
                : "translateY(80px)"
            }
            sx={{ color: "text.primary" }}
          >
            Don't have an account yet?
          </AuthSubtitleComp>
          <AuthSubtitleComp
            transform={
              authState === "REGISTER_FORM"
                ? "translateY(0px)"
                : "translateY(-80px)"
            }
            sx={{ color: "text.primary" }}
          >
            Already have an account?
          </AuthSubtitleComp>
          <AuthTypeSwitcherText
            onClick={() =>
              setAuthState((prev) =>
                prev === "LOGIN_FORM" ? "REGISTER_FORM" : "LOGIN_FORM"
              )
            }
            sx={{ color: "text.primary" }}
          >
            {authState === "LOGIN_FORM" ? "Register today" : "Switch to login"}
          </AuthTypeSwitcherText>
        </Stack>
      )}
      <CustomCenteredFlexBox>
        {authState !== "FORGOT_PW_FORM" ? (
          <FakeLink
            onClick={() => setAuthState("FORGOT_PW_FORM")}
            sx={{ color: "primary.main", transition: "color .3s" }}
          >
            Forgot password?
          </FakeLink>
        ) : (
          <FakeLink
            onClick={() => setAuthState("LOGIN_FORM")}
            sx={{ marginTop: "30px", color: "primary.main" }}
          >
            Back to login
          </FakeLink>
        )}
      </CustomCenteredFlexBox>
    </Box>
  );
}

/* ------------------ KOMPONENSEK IDE --------------- */

interface AuthPlacementProps {
  transform?: string;
  position?: "absolute" | "relative" | "static";
}

interface AuthHeaderProps {
  width: string;
  paddingRight: string;
  position?: "absolute" | "relative" | "static";
  display?: "flex" | "block" | "none";
}

const FakeLink = styled("p")({
  textDecoration: "underline",
  color: "#12B97F",
  cursor: "pointer",
});

const AuthTypeSwitcherText = styled("p")({
  borderRadius: "12px",
  fontWeight: 700,
  transition: "all 0.3s",
  cursor: "pointer",
  "&:hover": {
    textDecoration: "underline",
  },
});

const AuthHeader = styled(Stack, {
  shouldForwardProp: (prop) =>
    !["width", "paddingRight", "position", "display"].includes(prop as string),
})<AuthHeaderProps>(({ width, paddingRight, position, display }) => ({
  fontWeight: 800,
  fontSize: "45px",
  textTransform: "uppercase",
  margin: "auto",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  position: position || "static",
  height: "100%",
  display,
  width,
  paddingRight,
  color: "text.primary",
}));

const AuthSubtitleComp = styled("p", {
  shouldForwardProp: (prop) => !["transform"].includes(prop as string),
})<AuthPlacementProps>(({ transform }) => ({
  position: "absolute",
  left: 0,
  transition: "transform",
  transitionDuration: "0.5s",
  transform: transform,
}));

const ChangingHeaderComp = styled("p", {
  shouldForwardProp: (prop) => !["transform"].includes(prop as string),
})<AuthPlacementProps>(({ transform }) => ({
  fontWeight: 800,
  fontSize: "45px",
  textTransform: "uppercase",
  position: "absolute",
  transition: "all 0.5s",
  left: "135px",
  transform: transform,
}));
