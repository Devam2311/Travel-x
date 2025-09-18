from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) 


season_recommendations = {
 "railway": ["12049,Gatimaan Express,Delhi(NDLS),Jhansi(JHS),₹750", "12951,Mumbai Rajdhani Exp,Mumbai(BCT),Delhi(NDLS),₹2200", "12302,Howrah Rajdhani Exp,Howrah(HWH),Delhi(NDLS),₹2450"],
    "flight": ["mu-129,mum to ahm,3000", "boi-453,del to kol,5500", "ku-980,goa to ahm,4000","jo-640,asu to ch,4000"]
    }




@app.route('/recommend', methods=['GET'])
def recommend_places():
    season = request.args.get('season', '').lower()
    if season not in season_recommendations:
        return jsonify({"error": "Invalid season. Please choose from spring, summer, autumn, or winter."}), 400
    recommendations = season_recommendations[season]
    return jsonify({
        "season": season.capitalize(),
        "recommendations": recommendations
    })

if __name__ == '__main__':
    app.run(debug=True)
