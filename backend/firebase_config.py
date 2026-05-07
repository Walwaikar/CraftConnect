import firebase_admin
from firebase_admin import credentials, firestore, storage
import os
from dotenv import load_dotenv

load_dotenv()

# Initialize Firebase Admin SDK
service_account_file = os.getenv('FIREBASE_SERVICE_ACCOUNT', 'craftconnect-e6154-firebase-adminsdk-fbsvc-9e9108fde0.json')
if not os.path.isabs(service_account_file):
    candidate = os.path.join(os.path.dirname(__file__), service_account_file)
    if os.path.exists(candidate):
        service_account_file = candidate
    else:
        service_account_file = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', service_account_file))

if not os.path.exists(service_account_file):
    raise FileNotFoundError(
        f'Firebase service account file not found at {service_account_file}. '
        'Set FIREBASE_SERVICE_ACCOUNT in backend/.env or place the file in backend/'
    )

if not firebase_admin._apps:
    cred = credentials.Certificate(service_account_file)
    firebase_admin.initialize_app(cred, {
        'storageBucket': os.getenv('FIREBASE_STORAGE_BUCKET', 'craftconnect-e6154.appspot.com')
    })

# Initialize Firestore and Storage
db = firestore.client()
bucket = storage.bucket()

def get_firestore_client():
    return db

def get_storage_bucket():
    return bucket

def check_firestore_connection():
    try:
        list(db.collections())
        return True
    except Exception:
        return False