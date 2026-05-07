from flask import Blueprint, request, jsonify
from firebase_config import get_firestore_client

bp = Blueprint('services', __name__, url_prefix='/api/services')

db = get_firestore_client()

@bp.route('/', methods=['GET'])
def list_services():
    try:
        provider_id = request.args.get('providerId')
        services_ref = db.collection('services')
        if provider_id:
            services_ref = services_ref.where('providerId', '==', provider_id)

        docs = services_ref.stream()
        services = []
        for doc in docs:
            data = doc.to_dict()
            data['id'] = doc.id
            services.append(data)
        return jsonify(services)
    except Exception as error:
        return jsonify({'error': str(error)}), 500
