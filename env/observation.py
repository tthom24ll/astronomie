from flask import Flask, request, jsonify
from skyfield.api import load, Topos

app = Flask(__name__)

# Charger les éphémérides JPL
eph = load('de421.bsp')
earth, moon = eph['earth'], eph['moon']
ts = load.timescale()

@app.route('/moon', methods=['POST'])
def get_moon_position():
    data = request.get_json()

    latitude = data.get('latitude')
    longitude = data.get('longitude')

    if latitude is None or longitude is None:
        return jsonify({"error": "Latitude et longitude requises"}), 400

    # Observateur
    observer = earth + Topos(latitude_degrees=latitude, longitude_degrees=longitude)

    # Temps actuel
    t = ts.now()

    # Observation
    astrometric = observer.at(t).observe(moon).apparent()
    ra, dec, distance = astrometric.radec()

    result = {
        "ascension_droite_heures": round(ra.hours, 6),
        "declinaison_degres": round(dec.degrees, 6),
        "distance_km": round(distance.km, 2)
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(port=5000, host="0.0.0.0")

