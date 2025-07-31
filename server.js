const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

app.use(express.json());

// Sert les fichiers statiques dans /public
app.use(express.static(path.join(__dirname, 'public')));

// Route POST pour enregistrer la position GPS
app.post('/location', (req, res) => {
  const { latitude, longitude } = req.body;

  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return res.status(400).json({ error: 'Latitude ou longitude invalide' });
  }

  const line = `${longitude} ; ${latitude}\n`;
  const filePath = path.join(__dirname, 'positions.json');

  fs.appendFile(filePath, line, (err) => {
    if (err) {
      console.error("Erreur d'écriture :", err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    console.log("Position enregistrée :", line.trim());
    res.json({ status: 'Position enregistrée' });
  });
});

// Lance le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur en ligne sur http://localhost:${PORT}`);
});
