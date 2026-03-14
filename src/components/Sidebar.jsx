// src/components/Sidebar.jsx
import React from "react";
import {
    Drawer, List, ListItem, ListItemIcon, ListItemText,
    ListItemButton, Toolbar, Divider, Typography, Box,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";
import HelpIcon from "@mui/icons-material/Help";

const DRAWER_WIDTH = 240;

const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, tab: 0 },
    { label: "Utilisateurs", icon: <PeopleIcon />, tab: 1 },
    { label: "Commandes", icon: <ShoppingCartIcon />, tab: 2 },
    { label: "Rapports", icon: <AssessmentIcon />, tab: 3 },
    { label: "FAQ", icon: <HelpIcon />, tab: 4 },
    { label: "Paramètres", icon: <SettingsIcon />, tab: 5 },
];

export default function Sidebar({ open, activeTab, setActiveTab, variant = "permanent" }) {
    return (
        // ✅ COMPOSANT 5 : Drawer (Sidebar)
        <Drawer
            variant={variant}
            open={open}
            sx={{
                width: DRAWER_WIDTH,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: DRAWER_WIDTH,
                    boxSizing: "border-box",
                },
            }}
        >
            <Toolbar />
            <Box sx={{ p: 2 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ textTransform: "uppercase", letterSpacing: 1 }}>
                    Navigation
                </Typography>
            </Box>
            <Divider />
            {/* ✅ COMPOSANT 6 : List + ListItem */}
            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.label} disablePadding>
                        <ListItemButton
                            selected={activeTab === item.tab}
                            onClick={() => setActiveTab(item.tab)}
                            sx={{
                                borderRadius: 2,
                                mx: 1,
                                my: 0.3,
                                "&.Mui-selected": {
                                    bgcolor: "primary.main",
                                    color: "white",
                                    "& .MuiListItemIcon-root": { color: "white" },
                                },
                            }}
                        >
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
}