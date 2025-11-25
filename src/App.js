// src/App.js
import React, { useState, useMemo } from "react";
import Login from "./screens/Login";
import Register from "./screens/Register";
import Home from "./screens/Home";
import Today from "./screens/Today";
import Prescription from "./screens/Prescription";

import { auth } from "./firebase";
import {
  ThemeProvider,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Box,
} from "@mui/material";

import {
  Brightness4,
  Brightness7,
  Medication,
  Assignment,
  CalendarMonth,
} from "@mui/icons-material";

import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { createAppTheme } from "./theme";

function App() {
  const [page, setPage] = useState("login");
  const [mode, setMode] = useState("light");
  const theme = useMemo(() => createAppTheme(mode), [mode]);
  const isLoggedIn = !!auth.currentUser;

  const showBackground =
    isLoggedIn && !["login", "register"].includes(page);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Load animated background only after login */}
      {showBackground && (
        <>
          <Particles
            id="tsparticles"
            options={{
              particles: {
                number: { value: 45 },
                move: { speed: 0.7 },
                opacity: { value: 0.3 },
                links: { enable: true, color: "#ffffff" },
              },
            }}
            style={{ position: "fixed", inset: 0, zIndex: -2 }}
          />

          <div
            style={{
              position: "fixed",
              inset: 0,
              background:
                mode === "light"
                  ? "rgba(255,255,255,0.15)"
                  : "rgba(0,0,0,0.25)",
              backdropFilter: "blur(10px)",
              zIndex: -1,
            }}
          ></div>
        </>
      )}

      {/* Top Navigation Bar */}
      <AppBar position="sticky" sx={{ backdropFilter: "blur(8px)" }}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, cursor: "pointer", fontWeight: 600 }}
            onClick={() => setPage("home")}
          >
            MediTrack
          </Typography>

          {isLoggedIn && (
            <>
              <Button color="inherit" onClick={() => setPage("home")}>
                <Medication sx={{ mr: 1 }} /> Home
              </Button>
              <Button color="inherit" onClick={() => setPage("today")}>
                <CalendarMonth sx={{ mr: 1 }} /> Today
              </Button>
              <Button color="inherit" onClick={() => setPage("prescription")}>
                <Assignment sx={{ mr: 1 }} /> Prescription
              </Button>
            </>
          )}

          <IconButton
            color="inherit"
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
          >
            {mode === "light" ? <Brightness4 /> : <Brightness7 />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Main UI Body */}
      <Box
        sx={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            width: "100%",
            maxWidth: 480,
            background:
              mode === "light"
                ? "rgba(255,255,255,0.22)"
                : "rgba(0,0,0,0.4)",
            padding: "30px",
            backdropFilter: "blur(15px)",
            borderRadius: 20,
            boxShadow: "0 10px 35px rgba(0,0,0,0.35)",
          }}
        >
          {page === "login" && (
            <Login
              onLoginSuccess={() => setPage("home")}
              switchToRegister={() => setPage("register")}
            />
          )}

          {page === "register" && (
            <Register
              onRegisterSuccess={() => setPage("home")}
              switchToLogin={() => setPage("login")}
            />
          )}

          {page === "home" && <Home />}
          {page === "today" && <Today />}
          {page === "prescription" && <Prescription />}
        </motion.div>
      </Box>
    </ThemeProvider>
  );
}

export default App;
