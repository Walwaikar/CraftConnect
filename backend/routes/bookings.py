from flask import Blueprint, request, jsonify
from firebase_config import get_firestore_client
from datetime import datetime

bp = Blueprint('bookings', __name__, url_prefix='/api/bookings')

db = get_firestore_client()

@bp.route('/', methods=['GET'])
def list_bookings():
    try:
        customer_id = request.args.get('customerId')
        provider_id = request.args.get('providerId')

        bookings_ref = db.collection('bookings')
        if customer_id:
            bookings_ref = bookings_ref.where('customerId', '==', customer_id)
        if provider_id:
            bookings_ref = bookings_ref.where('providerId', '==', provider_id)

        docs = bookings_ref.stream()
        bookings = []
        for doc in docs:
            data = doc.to_dict()
            data['id'] = doc.id
            bookings.append(data)
        return jsonify(bookings)
    except Exception as error:
        return jsonify({'error': str(error)}), 500

@bp.route('/', methods=['POST'])
def create_booking():
    try:
        payload = request.get_json()
        payload['createdAt'] = datetime.now()
        doc_ref = db.collection('bookings').add(payload)
        return jsonify({'id': doc_ref[1].id, 'message': 'Booking created'}), 201
    except Exception as error:
        return jsonify({'error': str(error)}), 500

@bp.route('/<booking_id>', methods=['GET', 'PUT'])
def booking_detail(booking_id):
    try:
        doc = db.collection('bookings').document(booking_id).get()
        if not doc.exists:
            return jsonify({'error': 'Booking not found'}), 404

        if request.method == 'GET':
            data = doc.to_dict()
            data['id'] = doc.id
            return jsonify(data)

        payload = request.get_json()
        db.collection('bookings').document(booking_id).update(payload)
        return jsonify({'message': 'Booking updated'})
    except Exception as error:
        return jsonify({'error': str(error)}), 500
