// src/pages/UsersPage.jsx
import React, { useState } from "react";
import {
    Box, Tabs, Tab, Typography, Button, Chip,
    Table, TableBody, TableCell, TableHead, TableRow,
    TableContainer, Paper, Avatar, IconButton,
    Tooltip, Snackbar, Alert,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import UserFormDialog from "../components/UserFormDialog";
import { users as initialUsers } from "../data/mockData";

function TabPanel({ children, value, index }) {
    return value === index ? <Box sx={{ pt: 3 }}>{children}</Box> : null;
}

export default function UsersPage() {
    const [users, setUsers] = useState(initialUsers);
    const [tabValue, setTabValue] = useState(0);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editUser, setEditUser] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const handleSave = (user) => {
        if (editUser) {
            setUsers(users.map((u) => (u.id === user.id ? user : u)));
            setSnackbar({ open: true, message: "✅ Utilisateur modifié avec succès !", severity: "success" });
        } else {
            setUsers([...users, user]);
            setSnackbar({ open: true, message: "✅ Utilisateur ajouté !", severity: "success" });
        }
        setDialogOpen(false);
        setEditUser(null);
    };

    const handleDelete = (id) => {
        setUsers(users.filter((u) => u.id !== id));
        setSnackbar({ open: true, message: "🗑️ Utilisateur supprimé", severity: "warning" });
    };

    const handleEdit = (user) => {
        setEditUser(user);
        setDialogOpen(true);
    };

    // ✅ Colonnes pour DataGrid
    const columns = [
        { field: "id", headerName: "ID", width: 70 },
        {
            field: "nom", headerName: "Nom", flex: 1,
            renderCell: (params) => (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Avatar sx={{ bgcolor: "primary.main", width: 30, height: 30, fontSize: 12 }}>
                        {params.row.avatar}
                    </Avatar>
                    {params.value}
                </Box>
            ),
        },
        { field: "email", headerName: "Email", flex: 1 },
        { field: "ville", headerName: "Ville", width: 130 },
        {
            field: "role", headerName: "Rôle", width: 110,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    size="small"
                    color={params.value === "Admin" ? "error" : params.value === "Editor" ? "warning" : "default"}
                />
            ),
        },
        {
            field: "actif", headerName: "Statut", width: 100,
            renderCell: (params) => (
                <Chip label={params.value ? "Actif" : "Inactif"} color={params.value ? "success" : "default"} size="small" />
            ),
        },
        {
            field: "actions", headerName: "Actions", width: 110, sortable: false,
            renderCell: (params) => (
                <Box>
                    <Tooltip title="Modifier">
                        <IconButton size="small" color="primary" onClick={() => handleEdit(params.row)}>
                            <EditIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Supprimer">
                        <IconButton size="small" color="error" onClick={() => handleDelete(params.row.id)}>
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                </Box>
            ),
        },
    ];

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h5" fontWeight={700}>👥 Gestion des Utilisateurs</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => { setEditUser(null); setDialogOpen(true); }}
                >
                    Ajouter
                </Button>
            </Box>

            {/* ✅ COMPOSANT 18 : Tabs */}
            <Paper elevation={0} sx={{ border: "1px solid", borderColor: "divider" }}>
                <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ borderBottom: "1px solid", borderColor: "divider" }}>
                    <Tab label="📊 DataGrid Pro" />
                    <Tab label="📋 Table classique" />
                </Tabs>

                {/* ✅ COMPOSANT 19 : DataGrid */}
                <TabPanel value={tabValue} index={0}>
                    <Box sx={{ p: 2 }}>
                        <DataGrid
                            rows={users}
                            columns={columns}
                            pageSize={5}
                            rowsPerPageOptions={[5, 10]}
                            autoHeight
                            disableSelectionOnClick
                            sx={{ border: "none" }}
                        />
                    </Box>
                </TabPanel>

                {/* ✅ COMPOSANT 20 : Table classique */}
                <TabPanel value={tabValue} index={1}>
                    <TableContainer sx={{ p: 2 }}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell><strong>Utilisateur</strong></TableCell>
                                    <TableCell><strong>Email</strong></TableCell>
                                    <TableCell><strong>Ville</strong></TableCell>
                                    <TableCell><strong>Rôle</strong></TableCell>
                                    <TableCell><strong>Statut</strong></TableCell>
                                    <TableCell><strong>Actions</strong></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {users.map((user) => (
                                    <TableRow key={user.id} hover>
                                        <TableCell>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                <Avatar sx={{ bgcolor: "primary.main", width: 32, height: 32, fontSize: 12 }}>
                                                    {user.avatar}
                                                </Avatar>
                                                {user.nom}
                                            </Box>
                                        </TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.ville}</TableCell>
                                        <TableCell>
                                            <Chip label={user.role} size="small"
                                                color={user.role === "Admin" ? "error" : user.role === "Editor" ? "warning" : "default"} />
                                        </TableCell>
                                        <TableCell>
                                            <Chip label={user.actif ? "Actif" : "Inactif"} color={user.actif ? "success" : "default"} size="small" />
                                        </TableCell>
                                        <TableCell>
                                            <Tooltip title="Modifier">
                                                <IconButton size="small" color="primary" onClick={() => handleEdit(user)}>
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Supprimer">
                                                <IconButton size="small" color="error" onClick={() => handleDelete(user.id)}>
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </TabPanel>
            </Paper>

            {/* Dialog formulaire */}
            <UserFormDialog
                open={dialogOpen}
                onClose={() => { setDialogOpen(false); setEditUser(null); }}
                onSave={handleSave}
                editUser={editUser}
            />

            {/* ✅ COMPOSANT 21 : Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}