// src/pages/Dashboard.jsx
import React, { useState } from "react";
import { Box, Toolbar, useMediaQuery, useTheme } from "@mui/material";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardHome from "./DashboardHome";
import UsersPage from "./UsersPage";
import FAQPage from "./FAQPage";
import SettingsPage from "./SettingsPage";

const DRAWER_WIDTH = 240;

export default function Dashboard({ darkMode, setDarkMode }) {
    const [activeTab, setActiveTab] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const pages = [
        <DashboardHome />,
        <UsersPage />,
        null, // commandes
        null, // rapports
        <FAQPage />,
        <SettingsPage />,
    ];

    return (
        <Box sx={{ display: "flex" }}>
            {/* Navbar */}
            <Navbar
                onToggleDrawer={() => setDrawerOpen(!drawerOpen)}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            {/* Sidebar */}
            <Sidebar
                open={isMobile ? drawerOpen : true}
                variant={isMobile ? "temporary" : "permanent"}
                activeTab={activeTab}
                setActiveTab={(tab) => {
                    setActiveTab(tab);
                    if (isMobile) setDrawerOpen(false);
                }}
            />

            {/* Contenu principal */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
                    minHeight: "100vh",
                }}
            >
                <Toolbar />
                {pages[activeTab] || (
                    <Box sx={{ textAlign: "center", mt: 8, color: "text.secondary" }}>
                        🚧 Cette section est en cours de développement
                    </Box>
                )}
            </Box>
        </Box>
    );
}