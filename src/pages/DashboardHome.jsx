// src/pages/DashboardHome.jsx
import React from "react";
import { Box, Typography, Grid, Paper, Alert } from "@mui/material";
import StatsCards from "../components/StatsCards";
import { notifications } from "../data/mockData";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function DashboardHome() {
    return (
        <Box>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                🏠 Tableau de bord
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Bienvenue ! Voici un résumé de votre activité.
            </Typography>

            {/* Cartes statistiques */}
            <StatsCards />

            <Grid container spacing={3}>
                {/* Activité récente */}
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>📋 Activité récente</Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                            {notifications.map((n) => (
                                <Alert
                                    key={n.id}
                                    severity={n.type}
                                    icon={n.type === "success" ? <CheckCircleIcon /> : undefined}
                                    sx={{ borderRadius: 2 }}
                                >
                                    <Box>
                                        <Typography variant="body2">{n.text}</Typography>
                                        <Typography variant="caption" color="text.secondary">{n.time}</Typography>
                                    </Box>
                                </Alert>
                            ))}
                        </Box>
                    </Paper>
                </Grid>

                {/* Résumé système */}
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 3, height: "100%" }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>🖥️ État du système</Typography>
                        <Alert severity="success" sx={{ mb: 2 }}>Tous les services sont opérationnels</Alert>
                        <Alert severity="info">
                            Version 2.4.1 — Dernière mise à jour il y a 3 jours
                        </Alert>
                        <Box sx={{ mt: 3, p: 2, bgcolor: "action.hover", borderRadius: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                📌 <strong>MUI TP Dashboard</strong> — Ce projet démontre l'utilisation complète de Material UI v5
                                avec tous les composants essentiels : AppBar, Drawer, Grid, Card, TextField, Table, DataGrid, Dialog,
                                Snackbar, Alert, Autocomplete, Tabs, Accordion, Avatar, Icons, Badge, Tooltip, DatePicker, Progress et plus.
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}