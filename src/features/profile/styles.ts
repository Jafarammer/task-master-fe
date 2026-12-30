import type { Theme, SxProps } from "@mui/material/styles";

export const iconButtonSX = (): SxProps<Theme> => () => ({
  ":hover": {
    backgroundColor: "transparent",
  },
});

export const cardSX = (): SxProps<Theme> => () => ({
  borderRadius: 6,
  border: "1px solid #08CB00",
  p: 2,
});

export const cardContentSX = (): SxProps<Theme> => () => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
});

export const avatartSX = (): SxProps<Theme> => () => ({
  width: {
    xs: 40,
    sm: 80,
  },
  height: {
    xs: 40,
    sm: 80,
  },
  mb: 2,
  border: "1px solid #A0A0A0",
});

export const buttonTextSX = (): SxProps<Theme> => () => ({
  mb: 2,
  textTransform: "none",
});

export const dividerLineSX = (): SxProps<Theme> => () => ({
  mt: 3,
});

export const formLabelSX = (): SxProps<Theme> => () => ({
  mb: 1,
  fontSize: {
    xs: "12px",
    sm: "16px",
  },
});

export const fontBodySX = (): SxProps<Theme> => () => ({
  fontSize: {
    xs: "12px",
    sm: "16px",
  },
});

export const fontTitleSX = (): SxProps<Theme> => () => ({
  fontWeight: "bold",
  fontSize: {
    xs: "1.5rem",
    sm: "2rem",
  },
});

export const fontLabelSx = (): SxProps<Theme> => () => ({
  fontSize: {
    xs: "1rem",
    sm: "1.5rem",
  },
});

export const formControlSX = (): SxProps<Theme> => () => ({
  mt: 3,
});
