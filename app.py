# app.py - Backend Navigation GPS
from flask import Flask, jsonify, request
import geopy.distance

app = Flask(__name__)

@app.route('/api/route')
def get_route():
    start = request.args.get('start', '14.7167,-17.4677')  # Dakar
    end = request.args.get('end', '14.7167,-17.4677')
    return jsonify({
        'distance': '12.4 km',
        'duration': '22 min',
        'traffic': 'fluide',
        'eta': '14:25'
    })

@app.route('/api/traffic')
def get_traffic():
    return jsonify({'status': 'FIABLE', 'incidents': 2})

if __name__ == '__main__':
    app.run(debug=True)
