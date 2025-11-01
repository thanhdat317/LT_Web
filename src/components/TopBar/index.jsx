import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import "./styles.css";

/**
 * TopBar shows the app title on the left (your name) and
 * the current context on the right (set by child views).
 */
function TopBar({ title }) {
  return (
    <AppBar className="topbar-appBar" position="sticky" elevation={1}>
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" color="inherit">
            Lê Thành Đạt
          </Typography>
        </Box>
        <Typography variant="subtitle1" color="inherit">
          {title || ""}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
