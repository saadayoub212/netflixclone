const mongoose = require("mongoose");

mongoose
    .connect("mongodb://localhost:27017/projet_bd")
    .then(() => console.log("Connexion à la base de données réussie"))
    .catch((err) => console.error("Erreur de connexion à la base de données :", err));
