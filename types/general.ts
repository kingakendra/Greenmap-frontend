export type SnackbarProps = {
  message: string;
  isOpen: boolean;
  type: SnackbarType;
};

export type SnackbarType = "SUCCESS" | "ERROR" | "WARNING" | null;
