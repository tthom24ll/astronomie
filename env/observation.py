from skyfield.api import load, Topos

# 1. Charger les éphémérides
eph = load('de421.bsp')  # Éphémérides JPL de la NASA
earth, moon = eph['earth'], eph['moon']

# 2. Charger l'heure actuelle
ts = load.timescale()
t = ts.now()  # ou ts.utc(2025, 8, 4, 22, 0, 0)

# 3. Optionnel : observateur terrestre
# Exemple : Toulouse
observer = earth + Topos(latitude_degrees=43.6045, longitude_degrees=1.444)

# 4. Calcul de la position apparente
astrometric = observer.at(t).observe(moon).apparent()

# 5. Extraire ascension droite et déclinaison
ra, dec, distance = astrometric.radec()

print(f"Ascension droite : {ra.hours:.6f} heures")
print(f"Déclinaison : {dec.degrees:.6f} degrés")
print(f"Distance : {distance.km:.2f} km")
