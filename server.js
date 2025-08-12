const express = require('express');
const path = require('path');
const fs = require('fs');
const axios = require('axios');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const filePath = path.join(__dirname, 'positions.json');

// Si le fichier n'existe pas, on crée un objet vide
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify({}, null, 2));
}

app.post('/location', async (req, res) => {
  const { latitude, longitude } = req.body;

  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return res.status(400).json({ error: 'Latitude ou longitude invalide' });
  }

  try {
    // Appel au serveur Python pour calculer les données lunaires
    const response = await axios.post('http://localhost:5000/moon', { latitude, longitude });

    // Fusion des données position + lune
    const dataToSave = {
      latitude,
      longitude,
      ascension_droite_heures: response.data.ascension_droite_heures,
      declinaison_degres: response.data.declinaison_degres,
      distance_km: response.data.distance_km,
      temps_sideral_local_heures : response.data.temps_sideral_local_heures
    };

    // Écriture dans le fichier JSON
    fs.writeFileSync(filePath, JSON.stringify(dataToSave, null, 2));

    console.log("Données mises à jour :", dataToSave);

    res.json({
      status: 'Position et données lunaires enregistrées',
      data: dataToSave
    });

  } catch (err) {
    console.error("Erreur appel API Python :", err.message);
    res.status(500).json({ error: 'Impossible de contacter le serveur Python' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur Node.js en ligne sur http://localhost:${PORT}`);
});
