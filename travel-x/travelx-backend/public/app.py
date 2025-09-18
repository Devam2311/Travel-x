from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  


season_recommendations = {
    "summer": ["kerala , budget 18,000", "jammu and kashmir , budget 25,000", "goa , budget 20,000","sikkim , budget 28,000","mizoram , budget 30,000","meghalaya , budget 28,000"],
    "monsoon": ["dehradun , budget 23,000", "nainital , budget 25,000", "auli , budget 35,000","ladakh , budget 30,000","araku valley , budget 25,000"],
    "winter": ["kasauli , budget 28,000", "auli , budget 30,000", "spiti , budget 28,000","khajjiar , budget 30,000","pachmarhi , budget 35,000"]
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
    app.run(debug=True, port=8000)

