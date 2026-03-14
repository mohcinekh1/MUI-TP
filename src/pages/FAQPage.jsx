// src/pages/FAQPage.jsx
import React from "react";
import {
    Box, Typography, Accordion, AccordionSummary,
    AccordionDetails, Alert,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { accordionFAQ } from "../data/mockData";

export default function FAQPage() {
    return (
        <Box>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>❓ FAQ — Questions fréquentes</Typography>

            {/* ✅ COMPOSANT 22 : Alert (info) */}
            <Alert severity="info" sx={{ mb: 3 }}>
                Vous ne trouvez pas la réponse ? Contactez le support à support@demo.ma
            </Alert>

            {/* ✅ COMPOSANT 23 : Accordion */}
            {accordionFAQ.map((item, i) => (
                <Accordion key={i} elevation={0} sx={{ border: "1px solid", borderColor: "divider", mb: 1, borderRadius: "12px !important" }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography fontWeight={600}>{item.q}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography color="text.secondary">{item.r}</Typography>
                    </AccordionDetails>
                </Accordion>
            ))}
        </Box>
    );
}