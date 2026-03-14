// src/App.js
import React, { useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Dashboard from "./pages/Dashboard";

const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#6366f1" },
    secondary: { main: "#10b981" },
    background: { default: "#f1f5f9", paper: "#ffffff" },
  },
  typography: {
    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
  },
  shape: { borderRadius: 12 },
});

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#818cf8" },
    secondary: { main: "#34d399" },
    background: { default: "#0f172a", paper: "#1e293b" },
  },
  typography: {
    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
  },
  shape: { borderRadius: 12 },
});

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Dashboard darkMode={darkMode} setDarkMode={setDarkMode} />
    </ThemeProvider>
  );
}