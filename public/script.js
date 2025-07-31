document.getElementById('button_moon').addEventListener('click', () => {
  if (!navigator.geolocation) {
    console.error("La géolocalisation n'est pas supportée.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      // Ouvre directement Google Maps dans un nouvel onglet
      const googleMapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
      window.open(googleMapsUrl, '_blank');

      // Envoie les coordonnées au serveur (sans attendre la réponse)
      fetch('/location', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latitude, longitude })
      })
      .catch(err => console.error('Erreur envoi au serveur :', err));
    },
    (error) => {
      console.error("Erreur de géolocalisation :", error);
    }
  );
});
