// src/components/UserFormDialog.jsx
import React, { useState } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, Button, Grid, MenuItem, Checkbox,
    FormControlLabel, Alert, Typography, Box, Divider,
} from "@mui/material";
import { Autocomplete } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { villes, roles } from "../data/mockData";

export default function UserFormDialog({ open, onClose, onSave, editUser }) {
    const [form, setForm] = useState(
        editUser || { nom: "", email: "", ville: "", role: "", actif: true, dateNaissance: null }
    );
    const [errors, setErrors] = useState({});
    const [formAlert, setFormAlert] = useState(null);

    const handleChange = (field) => (e) => {
        setForm({ ...form, [field]: e.target.value });
        setErrors({ ...errors, [field]: "" });
    };

    const validate = () => {
        const newErrors = {};
        if (!form.nom) newErrors.nom = "Le nom est requis";
        if (!form.email || !form.email.includes("@")) newErrors.email = "Email invalide";
        if (!form.ville) newErrors.ville = "Choisissez une ville";
        if (!form.role) newErrors.role = "Choisissez un rôle";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) {
            setFormAlert("Veuillez corriger les erreurs ci-dessous.");
            return;
        }
        onSave({ ...form, id: editUser ? editUser.id : Date.now(), avatar: form.nom.slice(0, 2).toUpperCase() });
        setFormAlert(null);
    };

    return (
        // ✅ COMPOSANT 10 : Dialog
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700 }}>
                {editUser ? "✏️ Modifier l'utilisateur" : "➕ Nouvel utilisateur"}
            </DialogTitle>
            <Divider />
            <DialogContent>
                {/* ✅ COMPOSANT 11 : Alert (validation) */}
                {formAlert && (
                    <Alert severity="error" sx={{ mb: 2 }} onClose={() => setFormAlert(null)}>
                        {formAlert}
                    </Alert>
                )}

                <Box component="div" sx={{ mt: 1 }}>
                    <Grid container spacing={2}>
                        {/* ✅ COMPOSANT 12 : TextField */}
                        <Grid item xs={12}>
                            <TextField
                                label="Nom complet"
                                fullWidth
                                value={form.nom}
                                onChange={handleChange("nom")}
                                error={!!errors.nom}
                                helperText={errors.nom}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                label="Email"
                                type="email"
                                fullWidth
                                value={form.email}
                                onChange={handleChange("email")}
                                error={!!errors.email}
                                helperText={errors.email}
                                required
                            />
                        </Grid>

                        {/* ✅ COMPOSANT 13 : Autocomplete */}
                        <Grid item xs={12} sm={6}>
                            <Autocomplete
                                options={villes}
                                value={form.ville || null}
                                onChange={(_, val) => setForm({ ...form, ville: val || "" })}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Ville"
                                        error={!!errors.ville}
                                        helperText={errors.ville}
                                        required
                                    />
                                )}
                            />
                        </Grid>

                        {/* ✅ COMPOSANT 14 : TextField select (MenuItem) */}
                        <Grid item xs={12} sm={6}>
                            <TextField
                                select
                                label="Rôle"
                                fullWidth
                                value={form.role}
                                onChange={handleChange("role")}
                                error={!!errors.role}
                                helperText={errors.role}
                                required
                            >
                                {roles.map((r) => (
                                    <MenuItem key={r} value={r}>{r}</MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        {/* ✅ COMPOSANT 15 : DatePicker */}
                        <Grid item xs={12} sm={6}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                    label="Date de naissance"
                                    value={form.dateNaissance}
                                    onChange={(val) => setForm({ ...form, dateNaissance: val })}
                                    slotProps={{ textField: { fullWidth: true } }}
                                />
                            </LocalizationProvider>
                        </Grid>

                        {/* ✅ COMPOSANT 16 : Checkbox */}
                        <Grid item xs={12} sm={6} sx={{ display: "flex", alignItems: "center" }}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={form.actif}
                                        onChange={(e) => setForm({ ...form, actif: e.target.checked })}
                                        color="success"
                                    />
                                }
                                label="Compte actif"
                            />
                        </Grid>
                    </Grid>
                </Box>
            </DialogContent>
            <Divider />
            <DialogActions sx={{ p: 2, gap: 1 }}>
                {/* ✅ COMPOSANT 17 : Buttons (variants) */}
                <Button variant="outlined" startIcon={<CloseIcon />} onClick={onClose}>
                    Annuler
                </Button>
                <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSubmit}>
                    Enregistrer
                </Button>
            </DialogActions>
        </Dialog>
    );
}