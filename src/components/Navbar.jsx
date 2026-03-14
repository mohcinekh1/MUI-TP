// src/components/Navbar.jsx
import React, { useState } from "react";
import {
    AppBar, Toolbar, Typography, IconButton, Badge,
    Tooltip, Avatar, Menu, MenuItem, Switch, Box, Divider,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import MenuIcon from "@mui/icons-material/Menu";
import { notifications } from "../data/mockData";

export default function Navbar({ onToggleDrawer, darkMode, setDarkMode }) {
    const [anchorNotif, setAnchorNotif] = useState(null);
    const [anchorUser, setAnchorUser] = useState(null);

    return (
        // ✅ COMPOSANT 1 : AppBar + Toolbar
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
            <Toolbar>
                {/* Bouton pour ouvrir/fermer le Drawer */}
                <IconButton color="inherit" edge="start" onClick={onToggleDrawer} sx={{ mr: 2 }}>
                    <MenuIcon />
                </IconButton>

                <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
                    🚀 MUI Dashboard
                </Typography>

                {/* ✅ COMPOSANT 2 : Switch (Dark/Light mode) */}
                <Tooltip title={darkMode ? "Mode clair" : "Mode sombre"}>
                    <Box sx={{ display: "flex", alignItems: "center", mr: 1 }}>
                        <LightModeIcon fontSize="small" />
                        <Switch
                            checked={darkMode}
                            onChange={() => setDarkMode(!darkMode)}
                            color="default"
                            size="small"
                        />
                        <DarkModeIcon fontSize="small" />
                    </Box>
                </Tooltip>

                {/* ✅ COMPOSANT 3 : Badge + Menu (Notifications) */}
                <Tooltip title="Notifications">
                    <IconButton color="inherit" onClick={(e) => setAnchorNotif(e.currentTarget)}>
                        <Badge badgeContent={notifications.length} color="error">
                            <NotificationsIcon />
                        </Badge>
                    </IconButton>
                </Tooltip>
                <Menu
                    anchorEl={anchorNotif}
                    open={Boolean(anchorNotif)}
                    onClose={() => setAnchorNotif(null)}
                    PaperProps={{ sx: { width: 320 } }}
                >
                    <MenuItem disabled><Typography variant="subtitle2" fontWeight={700}>Notifications</Typography></MenuItem>
                    <Divider />
                    {notifications.map((n) => (
                        <MenuItem key={n.id} onClick={() => setAnchorNotif(null)}>
                            <Box>
                                <Typography variant="body2">{n.text}</Typography>
                                <Typography variant="caption" color="text.secondary">{n.time}</Typography>
                            </Box>
                        </MenuItem>
                    ))}
                </Menu>

                {/* ✅ COMPOSANT 4 : Avatar + Menu utilisateur */}
                <Tooltip title="Mon profil">
                    <IconButton onClick={(e) => setAnchorUser(e.currentTarget)} sx={{ ml: 1 }}>
                        <Avatar sx={{ bgcolor: "secondary.main", width: 36, height: 36 }}>A</Avatar>
                    </IconButton>
                </Tooltip>
                <Menu
                    anchorEl={anchorUser}
                    open={Boolean(anchorUser)}
                    onClose={() => setAnchorUser(null)}
                >
                    <MenuItem>Mon profil</MenuItem>
                    <MenuItem>Paramètres</MenuItem>
                    <Divider />
                    <MenuItem>Déconnexion</MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>
    );
}