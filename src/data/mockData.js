// src/data/mockData.js

export const users = [
    { id: 1, nom: "Ali Benali", email: "ali@demo.ma", ville: "Casablanca", role: "Admin", actif: true, avatar: "AB" },
    { id: 2, nom: "Sara Idrissi", email: "sara@demo.ma", ville: "Rabat", role: "User", actif: true, avatar: "SI" },
    { id: 3, nom: "Karim Tazi", email: "karim@demo.ma", ville: "Marrakech", role: "Editor", actif: false, avatar: "KT" },
    { id: 4, nom: "Nadia Alami", email: "nadia@demo.ma", ville: "Fès", role: "User", actif: true, avatar: "NA" },
    { id: 5, nom: "Youssef Elamrani", email: "youssef@demo.ma", ville: "Tanger", role: "Editor", actif: true, avatar: "YE" },
];

export const stats = [
    { label: "Utilisateurs", value: 1284, color: "#6366f1", icon: "people" },
    { label: "Commandes", value: 342, color: "#10b981", icon: "shopping" },
    { label: "Revenus", value: "84 200 MAD", color: "#f59e0b", icon: "money" },
    { label: "Alertes", value: 7, color: "#ef4444", icon: "alert" },
];

export const villes = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès"];

export const roles = ["Admin", "Editor", "User", "Viewer"];

export const notifications = [
    { id: 1, text: "Nouvel utilisateur inscrit", type: "success", time: "Il y a 2 min" },
    { id: 2, text: "Commande #342 en attente", type: "warning", time: "Il y a 15 min" },
    { id: 3, text: "Erreur de paiement détectée", type: "error", time: "Il y a 1h" },
    { id: 4, text: "Sauvegarde terminée", type: "info", time: "Il y a 3h" },
];

export const accordionFAQ = [
    { q: "Comment créer un compte ?", r: "Rendez-vous sur la page d'inscription et remplissez le formulaire." },
    { q: "Comment réinitialiser mon mot de passe ?", r: "Cliquez sur 'Mot de passe oublié' sur la page de connexion." },
    { q: "Quels sont les moyens de paiement acceptés ?", r: "Carte bancaire, virement, et paiement mobile." },
];