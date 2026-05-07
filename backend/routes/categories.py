from flask import Blueprint, jsonify
from firebase_config import get_firestore_client

bp = Blueprint('categories', __name__, url_prefix='/api/categories')

db = get_firestore_client()

@bp.route('/', methods=['GET'])
def list_categories():
    try:
        docs = db.collection('categories').stream()
        categories = []
        for doc in docs:
            data = doc.to_dict()
            data['id'] = doc.id
            categories.append(data)
        return jsonify(categories)
    except Exception as error:
        return jsonify({'error': str(error)}), 500
