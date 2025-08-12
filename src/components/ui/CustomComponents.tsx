import { Box, Button, Stack, styled, TextField } from "@mui/material";

interface FlexBoxProps {
  flexDirection?: "row" | "column";
  gap?: number | string;
  position?: "absolute" | "relative" | "static";
}

export const GeneralCustomButton = styled(Button)({
  borderRadius: "10px",
  fontWeight: 700,
  fontSize: "18px",
  padding: "13px 0",
  fontFamily: "'Inter', sans-serif",
  cursor: "pointer",
  border: "none",
  color: "white",
  textTransform: "uppercase",
  transition: "all .5s",
});

export const StyledTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    height: "40px",
    borderRadius: "10px",
    paddingRight: 0,
  },
  "& .MuiOutlinedInput-input": {
    padding: "10px 14px",
  },
  "& .MuiInputLabel-root": {
    top: "-8px",

    "&.MuiInputLabel-shrink": {
      top: "0",
      color: "text.primary",
    },
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "text.primary",
  },
});

export const StyledLeftBorderedTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    height: "40px",
    borderRadius: "20px 0 0 20px",
    paddingRight: 0,
  },
  "& .MuiOutlinedInput-input": {
    padding: "10px 14px",
  },
  "& .MuiInputLabel-root": {
    top: "-8px",

    "&.MuiInputLabel-shrink": {
      top: "0",
      color: "text.primary",
    },
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "text.primary",
  },
});

export const StyledAuthTextField = styled(TextField)({
  "& .MuiInputLabel-root": {
    "&.MuiInputLabel-shrink": {
      color: "text.primary",
    },
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "text.primary",
  },
});

export const CustomCenteredFlexBox = styled(Stack, {
  shouldForwardProp: (prop) =>
    !["flexDirection", "gap", "justifyContent", "alignItems"].includes(
      prop as string
    ),
})<FlexBoxProps>(({ flexDirection, gap, theme, position }) => ({
  flexDirection: flexDirection || "row",
  gap: typeof gap === "number" ? theme.spacing(gap) : gap,
  justifyContent: "center",
  alignItems: "center",
  position: position || "static",
  height: "100%",
}));

export const CustomMovingComp = styled(Box, {});
