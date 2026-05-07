from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from routes.providers import bp as providers_bp
from routes.services import bp as services_bp
from routes.bookings import bp as bookings_bp
from routes.reviews import bp as reviews_bp
from routes.categories import bp as categories_bp

load_dotenv()

app = Flask(__name__)
CORS(app)

app.register_blueprint(providers_bp)
app.register_blueprint(services_bp)
app.register_blueprint(bookings_bp)
app.register_blueprint(reviews_bp)
app.register_blueprint(categories_bp)

@app.route('/')
def index():
    return {'message': 'CraftConnect API is running'}

@app.route('/api/health', methods=['GET'])
def health_check():
    from firebase_config import check_firestore_connection

    firestore_ok = check_firestore_connection()
    if firestore_ok:
        return {'status': 'ok', 'firestore': 'connected'}
    return {'status': 'error', 'firestore': 'not connected'}, 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
