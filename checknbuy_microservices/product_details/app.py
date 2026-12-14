from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend integration

products = [
    {"id": "p1", "name": "Quantum Laptop Pro", "category": "Electronics"},
    {"id": "p2", "name": "Noise-Canceling Headphones X7", "category": "Audio"},
    {"id": "p3", "name": "Ultra-Wide Gaming Monitor 34", "category": "Electronics"},
    {"id": "p4", "name": "Ergonomic Mechanical Keyboard", "category": "Peripherals"}
]

@app.route('/api/products', methods=['GET'])
def get_products():
    return jsonify(products)

if __name__ == '__main__':
    print("Product Details Microservice (Python) running on http://127.0.0.1:5000")
    app.run(host='127.0.0.1', port=5000, debug=True)
