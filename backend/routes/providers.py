from flask import Blueprint, request, jsonify
from firebase_config import get_firestore_client

bp = Blueprint('providers', __name__, url_prefix='/api/providers')

db = get_firestore_client()

@bp.route('/', methods=['GET'])
def list_providers():
    try:
        query = request.args.get('q', '').lower()
        category = request.args.get('category', '')

        providers_ref = db.collection('providers')
        if category:
            providers_ref = providers_ref.where('profession', '==', category)

        docs = providers_ref.stream()
        providers = []

        for doc in docs:
            data = doc.to_dict()
            data['providerId'] = doc.id
            if query:
                if query not in (data.get('name', '').lower() + ' ' + data.get('profession', '').lower()):
                    continue
            providers.append(data)

        return jsonify(providers)
    except Exception as error:
        return jsonify({'error': str(error)}), 500

@bp.route('/<provider_id>', methods=['GET'])
def get_provider(provider_id):
    try:
        doc = db.collection('providers').document(provider_id).get()
        if not doc.exists:
            return jsonify({'error': 'Provider not found'}), 404
        data = doc.to_dict()
        data['providerId'] = doc.id
        return jsonify(data)
    except Exception as error:
        return jsonify({'error': str(error)}), 500
