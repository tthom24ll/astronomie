const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const filePath = path.join(__dirname, 'positions.json');

// S'assure que le fichier existe et contient au moins un tableau vide
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, '[]');
}

app.post('/location', (req, res) => {
  const { latitude, longitude } = req.body;

  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return res.status(400).json({ error: 'Latitude ou longitude invalide' });
  }

  // Lecture du contenu existant
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error("Erreur lecture JSON :", err);
      return res.status(500).json({ error: 'Erreur lecture fichier' });
    }

    let positions = [];
    try {
      positions = JSON.parse(data);
    } catch (parseErr) {
      console.error("Erreur parse JSON :", parseErr);
      return res.status(500).json({ error: 'Fichier JSON invalide' });
    }

    // Ajout de la nouvelle position
    positions.push({ latitude, longitude });

    // Réécriture du fichier avec la nouvelle liste
    fs.writeFile(filePath, JSON.stringify(positions, null, 2), (err) => {
      if (err) {
        console.error("Erreur écriture JSON :", err);
        return res.status(500).json({ error: 'Erreur écriture fichier' });
      }

      console.log("Position ajoutée :", { latitude, longitude });
      res.json({ status: 'Position enregistrée' });
    });
  });
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur en ligne sur http://localhost:${PORT}`);
});
