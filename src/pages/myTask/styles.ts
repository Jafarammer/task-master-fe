// taskFilter.styles.ts
import { alpha } from "@mui/material/styles";
import type { Theme, SxProps } from "@mui/material/styles";

export const toggleGroupSx = (): SxProps<Theme> => (theme) => ({
  width: { xs: "100%", sm: "auto" },
  bgcolor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.03)" : "#f1f5f9",
  borderRadius: "8px",
  p: 0.5,
  display: "flex",
  gap: 1,

  ".MuiToggleButton-root": {
    flex: { xs: 1, sm: "initial" },
    textTransform: "none",
    border: "none",
    borderRadius: "8px",
    px: { xs: 1, sm: 3 },
    fontSize: {
      xs: "12px",
      sm: "16px",
    },
    color:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,0.7)"
        : "rgba(0,0,0,0.7)",
    transition: "all 150ms ease",
  },

  ".MuiToggleButton-root.Mui-selected": {
    bgcolor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,0.06)"
        : "rgba(0,0,0,0.06)",
    color: theme.palette.getContrastText(
      theme.palette.mode === "dark" ? "#111827" : "#ffffff",
    ),
    fontWeight: 700,
  },
});

export const getTaskItemSx =
  (index: number, tasksLength: number): SxProps<Theme> =>
  (theme) => ({
    borderBottomLeftRadius: index === tasksLength - 1 ? "8px" : 0,
    borderBottomRightRadius: index === tasksLength - 1 ? "8px" : 0,
    borderTopLeftRadius: index === 0 ? "8px" : 0,
    borderTopRightRadius: index === 0 ? "8px" : 0,

    // border sesuai theme
    borderTop: index === 0 ? `1px solid ${theme.palette.divider}` : 0,
    borderBottom: `1px solid ${theme.palette.divider}`,
    borderLeft: `1px solid ${theme.palette.divider}`,
    borderRight: `1px solid ${theme.palette.divider}`,

    backgroundColor:
      theme.palette.mode === "dark"
        ? alpha(theme.palette.background.paper, 0.6)
        : theme.palette.background.paper,
  });

export const chipSx = (): SxProps<Theme> => ({
  borderRadius: 2,
  width: "100px",
  fontSize: {
    xs: "12px",
    sm: "16px",
  },
  "@media (max-width:600px)": {
    width: "64px",
  },
});

export const fontBodySX = (): SxProps<Theme> => (theme) => ({
  fontSize: {
    xs: "12px",
    sm: "16px",
  },
});

export const fontTitleSX = (): SxProps<Theme> => (theme) => ({
  fontWeight: "bold",
  fontSize: {
    xs: "1.5rem",
    sm: "2rem",
  },
});

export const fontLabelSx = (): SxProps<Theme> => (theme) => ({
  fontSize: {
    xs: "1rem",
    sm: "1.5rem",
  },
});

export const listSx = (): SxProps<Theme> => (theme) => ({
  m: 0,
});
