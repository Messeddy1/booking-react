# Dental Booking

Système de réservation pour un cabinet dentaire, partie front-end.

## Fonctionnalités

- Prise de rendez-vous en étapes : service, dentiste, date et heure, coordonnées
- Connexion et routes protégées
- Tableau de bord administrateur : services et employés
- Espace employé : profil, jours de travail et rendez-vous

## Technologies

React, React Router, Context API, Axios, Tailwind CSS, date-fns. Le back-end est une API Laravel avec MySQL.

## Installation

```bash
npm install
npm run dev
```

L'application attend l'API Laravel sur `http://localhost:8000/api` (voir `src/context/UseApi.jsx`).
