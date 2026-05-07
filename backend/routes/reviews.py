from flask import Blueprint, request, jsonify
from firebase_config import get_firestore_client
from datetime import datetime

bp = Blueprint('reviews', __name__, url_prefix='/api/reviews')

db = get_firestore_client()

@bp.route('/', methods=['GET'])
def list_reviews():
    try:
        provider_id = request.args.get('providerId')
        reviews_ref = db.collection('reviews')
        if provider_id:
            reviews_ref = reviews_ref.where('providerId', '==', provider_id)

        docs = reviews_ref.stream()
        reviews = []
        for doc in docs:
            data = doc.to_dict()
            data['id'] = doc.id
            reviews.append(data)
        return jsonify(reviews)
    except Exception as error:
        return jsonify({'error': str(error)}), 500

@bp.route('/', methods=['POST'])
def create_review():
    try:
        payload = request.get_json()
        payload['createdAt'] = datetime.now()
        doc_ref = db.collection('reviews').add(payload)
        return jsonify({'id': doc_ref[1].id, 'message': 'Review created'}), 201
    except Exception as error:
        return jsonify({'error': str(error)}), 500
