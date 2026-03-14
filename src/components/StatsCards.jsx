// src/components/StatsCards.jsx
import React from "react";
import { Grid, Card, CardContent, Typography, Box, LinearProgress } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import WarningIcon from "@mui/icons-material/Warning";
import { stats } from "../data/mockData";

const iconMap = {
    people: <PeopleIcon fontSize="large" />,
    shopping: <ShoppingCartIcon fontSize="large" />,
    money: <AttachMoneyIcon fontSize="large" />,
    alert: <WarningIcon fontSize="large" />,
};

const progressMap = [78, 45, 62, 30];

export default function StatsCards() {
    return (
        // ✅ COMPOSANT 7 : Grid
        <Grid container spacing={3} sx={{ mb: 3 }}>
            {stats.map((stat, index) => (
                <Grid item xs={12} sm={6} md={3} key={stat.label}>
                    {/* ✅ COMPOSANT 8 : Card */}
                    <Card elevation={0} sx={{ border: "1px solid", borderColor: "divider", borderRadius: 3 }}>
                        <CardContent>
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                                <Box>
                                    <Typography variant="body2" color="text.secondary" gutterBottom>
                                        {stat.label}
                                    </Typography>
                                    <Typography variant="h4" fontWeight={800} sx={{ color: stat.color }}>
                                        {stat.value}
                                    </Typography>
                                </Box>
                                <Box
                                    sx={{
                                        bgcolor: stat.color + "22",
                                        color: stat.color,
                                        borderRadius: 2,
                                        p: 1.5,
                                    }}
                                >
                                    {iconMap[stat.icon]}
                                </Box>
                            </Box>
                            {/* ✅ COMPOSANT 9 : LinearProgress */}
                            <LinearProgress
                                variant="determinate"
                                value={progressMap[index]}
                                sx={{
                                    height: 6,
                                    borderRadius: 3,
                                    bgcolor: stat.color + "22",
                                    "& .MuiLinearProgress-bar": { bgcolor: stat.color },
                                }}
                            />
                            <Typography variant="caption" color="text.secondary">
                                {progressMap[index]}% de l'objectif
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}