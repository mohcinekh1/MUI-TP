// src/pages/SettingsPage.jsx
import React, { useState } from "react";
import {
    Box, Typography, Grid, Paper, Avatar, AvatarGroup,
    Chip, LinearProgress, CircularProgress, Tooltip,
    Button, Switch, FormControlLabel, Divider, Alert,
    List, ListItem, ListItemText, ListItemAvatar, Badge,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HomeIcon from "@mui/icons-material/Home";
import StarIcon from "@mui/icons-material/Star";
import EmailIcon from "@mui/icons-material/Email";
import NotificationsIcon from "@mui/icons-material/Notifications";

export default function SettingsPage() {
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState({
        emailNotif: true,
        pushNotif: false,
        newsletter: true,
        twoFactor: false,
    });

    const handleFakeLoad = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
    };

    return (
        <Box>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>⚙️ Paramètres & Composants</Typography>

            <Grid container spacing={3}>
                {/* Section Avatars */}
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                            {/* ✅ COMPOSANT 24 : Icons */}
                            <HomeIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                            Avatars & Badges
                        </Typography>

                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
                            {/* ✅ COMPOSANT 25 : Avatar (couleurs) */}
                            <Tooltip title="Ali Benali"><Avatar sx={{ bgcolor: "#6366f1" }}>AB</Avatar></Tooltip>
                            <Tooltip title="Sara Idrissi"><Avatar sx={{ bgcolor: "#10b981" }}>SI</Avatar></Tooltip>
                            <Tooltip title="Photo"><Avatar src="https://i.pravatar.cc/40?img=5" /></Tooltip>
                            <Tooltip title="Grand Avatar"><Avatar sx={{ bgcolor: "#f59e0b", width: 56, height: 56 }}>KT</Avatar></Tooltip>
                        </Box>

                        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>AvatarGroup (team)</Typography>
                        <AvatarGroup max={4}>
                            <Avatar sx={{ bgcolor: "#6366f1" }}>AB</Avatar>
                            <Avatar sx={{ bgcolor: "#10b981" }}>SI</Avatar>
                            <Avatar sx={{ bgcolor: "#f59e0b" }}>KT</Avatar>
                            <Avatar sx={{ bgcolor: "#ef4444" }}>NA</Avatar>
                            <Avatar sx={{ bgcolor: "#8b5cf6" }}>YE</Avatar>
                        </AvatarGroup>

                        <Divider sx={{ my: 2 }} />

                        {/* ✅ COMPOSANT 26 : Badge */}
                        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>Badges</Typography>
                        <Box sx={{ display: "flex", gap: 3 }}>
                            <Badge badgeContent={4} color="error">
                                <EmailIcon />
                            </Badge>
                            <Badge badgeContent={12} color="primary">
                                <NotificationsIcon />
                            </Badge>
                            <Badge variant="dot" color="success">
                                <Avatar sx={{ width: 32, height: 32, bgcolor: "grey.400" }}>U</Avatar>
                            </Badge>
                        </Box>
                    </Paper>
                </Grid>

                {/* Section Chips */}
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                            <StarIcon sx={{ mr: 1, verticalAlign: "middle", color: "#f59e0b" }} />
                            Chips & Tags
                        </Typography>

                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                            <Chip label="Actif" color="success" />
                            <Chip label="Inactif" color="default" />
                            <Chip label="Admin" color="error" />
                            <Chip label="Editor" color="warning" />
                            <Chip label="Casablanca" variant="outlined" />
                            <Chip label="Supprimable" onDelete={() => { }} color="primary" />
                            <Chip label="Avec icône" icon={<CheckCircleIcon />} color="secondary" />
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Alertes</Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            {/* ✅ COMPOSANT 27 : Alert (4 variants) */}
                            <Alert severity="success" icon={<CheckCircleIcon />}>Opération réussie !</Alert>
                            <Alert severity="error">Une erreur est survenue</Alert>
                            <Alert severity="warning">Attention, vérifiez les données</Alert>
                            <Alert severity="info">Mise à jour disponible</Alert>
                        </Box>
                    </Paper>
                </Grid>

                {/* Section Progress & Loaders */}
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Progress & Loaders</Typography>

                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>LinearProgress</Typography>
                        {/* ✅ COMPOSANT 28 : LinearProgress */}
                        <LinearProgress variant="determinate" value={70} sx={{ mb: 1, height: 8, borderRadius: 4 }} />
                        <LinearProgress variant="determinate" value={45} color="secondary" sx={{ mb: 1, height: 8, borderRadius: 4 }} />
                        <LinearProgress variant="indeterminate" color="warning" sx={{ mb: 2, height: 8, borderRadius: 4 }} />

                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>CircularProgress</Typography>
                        {/* ✅ COMPOSANT 29 : CircularProgress */}
                        <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                            <CircularProgress />
                            <CircularProgress color="secondary" />
                            <CircularProgress variant="determinate" value={75} color="success" />
                            <CircularProgress size={20} thickness={6} color="error" />
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Button variant="contained" onClick={handleFakeLoad} disabled={loading} fullWidth>
                            {loading ? <><CircularProgress size={20} sx={{ mr: 1 }} color="inherit" /> Chargement...</> : "🔄 Simuler un chargement"}
                        </Button>
                    </Paper>
                </Grid>

                {/* Section Switches & Notifs */}
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Préférences & Notifications</Typography>

                        <List disablePadding>
                            {[
                                { key: "emailNotif", label: "Notifications email", icon: <EmailIcon color="primary" /> },
                                { key: "pushNotif", label: "Notifications push", icon: <NotificationsIcon color="warning" /> },
                                { key: "newsletter", label: "Newsletter mensuelle", icon: <StarIcon color="secondary" /> },
                                { key: "twoFactor", label: "Authentification 2FA", icon: <CheckCircleIcon color="success" /> },
                            ].map((item) => (
                                <ListItem key={item.key} disableGutters>
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: "action.hover" }}>{item.icon}</Avatar>
                                    </ListItemAvatar>
                                    <ListItemText primary={item.label} />
                                    {/* ✅ COMPOSANT 30 : Switch */}
                                    <Switch
                                        checked={settings[item.key]}
                                        onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                                        color="primary"
                                    />
                                </ListItem>
                            ))}
                        </List>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                            {/* ✅ COMPOSANT 31 : Buttons (toutes les variantes) */}
                            <Button variant="contained">Contained</Button>
                            <Button variant="outlined">Outlined</Button>
                            <Button variant="text">Text</Button>
                            <Button variant="contained" color="error" size="small">Danger</Button>
                            <Button variant="contained" color="success" size="large">Large</Button>
                            <Button variant="outlined" disabled>Désactivé</Button>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}