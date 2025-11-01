import "./App.css";
import React, { useState, useMemo } from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";

function App() {
  const [contextTitle, setContextTitle] = useState("");

  // We memoize the setter so children can update the TopBar context
  const topbarContext = useMemo(() => ({
    setTitle: setContextTitle
  }), []);

  return (
    <Router>
      <div>
        <TopBar title={contextTitle} />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={3} md={3} lg={2}>
            <Paper elevation={1} style={{ margin: 10, padding: 10 }}>
              <UserList setTopBarTitle={setContextTitle} />
            </Paper>
          </Grid>
          <Grid item xs={12} sm={9} md={9} lg={10}>
            <Paper elevation={1} style={{ margin: 10, padding: 10 }}>
              <Routes>
                <Route path="/" element={<Navigate to="/users" replace />} />
                <Route path="/users" element={<div>Choose a user from the left.</div>} />
                <Route path="/users/:userId" element={<UserDetail setTopBarTitle={setContextTitle} />} />
                <Route path="/photos/:userId" element={<UserPhotos setTopBarTitle={setContextTitle} />} />
                {/* Fallback to user list */}
                <Route path="*" element={<Navigate to="/users" replace />} />
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
}

export default App;
