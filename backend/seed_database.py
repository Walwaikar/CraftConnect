#!/usr/bin/env python3
"""
Database Seeder for CraftConnect
Populates Firestore with sample data for development and testing
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from firebase_config import get_firestore_client
from datetime import datetime
import random

def seed_database():
    """Seed the database with sample data"""
    db = get_firestore_client()

    print("🌱 Starting database seeding...")

    # Clear existing data (optional - uncomment if needed)
    # clear_collections(db)

    # Seed categories
    seed_categories(db)

    # Seed providers
    seed_providers(db)

    # Seed users
    seed_users(db)

    # Seed services
    seed_services(db)

    # Seed reviews
    seed_reviews(db)

    # Seed bookings
    seed_bookings(db)

    print("✅ Database seeding completed successfully!")

def clear_collections(db):
    """Clear all collections (use with caution)"""
    collections = ['categories', 'providers', 'users', 'services', 'reviews', 'bookings']

    for collection_name in collections:
        docs = db.collection(collection_name).stream()
        for doc in docs:
            doc.reference.delete()
        print(f"🗑️  Cleared {collection_name} collection")

def seed_categories(db):
    """Seed service categories"""
    categories = [
        {
            'id': 'electrician',
            'name': 'Electrician',
            'description': 'Wiring, repairs, installations',
            'icon': '⚡',
            'createdAt': datetime.now()
        },
        {
            'id': 'plumber',
            'name': 'Plumber',
            'description': 'Pipes, leaks, fittings',
            'icon': '🚰',
            'createdAt': datetime.now()
        },
        {
            'id': 'painter',
            'name': 'Painter',
            'description': 'Walls, finishes, textures',
            'icon': '🎨',
            'createdAt': datetime.now()
        },
        {
            'id': 'carpenter',
            'name': 'Carpenter',
            'description': 'Furniture, cabinets, woodwork',
            'icon': '🪚',
            'createdAt': datetime.now()
        },
        {
            'id': 'cleaner',
            'name': 'Cleaner',
            'description': 'Deep cleaning and maintenance',
            'icon': '🧹',
            'createdAt': datetime.now()
        },
        {
            'id': 'ac_repair',
            'name': 'AC Repair',
            'description': 'Cooling services and maintenance',
            'icon': '❄️',
            'createdAt': datetime.now()
        },
        {
            'id': 'appliance_repair',
            'name': 'Appliance Repair',
            'description': 'Home appliance servicing',
            'icon': '🔧',
            'createdAt': datetime.now()
        }
    ]

    for category in categories:
        db.collection('categories').document(category['id']).set(category)

    print(f"📂 Seeded {len(categories)} categories")

def seed_providers(db):
    """Seed professional providers"""
    providers = [
        {
            'providerId': 'prov_001',
            'name': 'Rajesh Kumar',
            'profession': 'Electrician',
            'experience': 8,
            'description': 'Certified electrician with 8+ years of experience in residential and commercial electrical work. Specializing in wiring, repairs, and installations.',
            'profileImage': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
            'portfolioImages': [
                'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=400&fit=crop',
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
            ],
            'rating': 4.8,
            'reviewCount': 24,
            'serviceAreas': ['Delhi', 'Noida', 'Gurgaon'],
            'verified': True,
            'hourlyRate': 450,
            'phone': '+91-9876543210',
            'email': 'rajesh.electrician@email.com',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_002',
            'name': 'Priya Sharma',
            'profession': 'Plumber',
            'experience': 6,
            'description': 'Professional plumber specializing in leak repairs, pipe installations, and bathroom fittings. Available 24/7 for emergencies.',
            'profileImage': 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
            'portfolioImages': [
                'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop',
                'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop'
            ],
            'rating': 4.9,
            'reviewCount': 31,
            'serviceAreas': ['Mumbai', 'Thane', 'Navi Mumbai'],
            'verified': True,
            'hourlyRate': 380,
            'phone': '+91-9876543211',
            'email': 'priya.plumber@email.com',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_003',
            'name': 'Amit Singh',
            'profession': 'Painter',
            'experience': 10,
            'description': 'Expert painter with 10 years of experience in interior and exterior painting. Using premium paints and techniques for lasting results.',
            'profileImage': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
            'portfolioImages': [
                'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&h=400&fit=crop',
                'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop'
            ],
            'rating': 4.7,
            'reviewCount': 18,
            'serviceAreas': ['Bangalore', 'Whitefield', 'Electronic City'],
            'verified': True,
            'hourlyRate': 320,
            'phone': '+91-9876543212',
            'email': 'amit.painter@email.com',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_004',
            'name': 'Sunita Patel',
            'profession': 'Cleaner',
            'experience': 5,
            'description': 'Professional home cleaner offering deep cleaning services for homes and offices. Eco-friendly products and thorough cleaning guaranteed.',
            'profileImage': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
            'portfolioImages': [
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
                'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop'
            ],
            'rating': 4.6,
            'reviewCount': 27,
            'serviceAreas': ['Chennai', 'Adyar', 'T. Nagar'],
            'verified': True,
            'hourlyRate': 250,
            'phone': '+91-9876543213',
            'email': 'sunita.cleaner@email.com',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_005',
            'name': 'Vikram Joshi',
            'profession': 'Carpenter',
            'experience': 12,
            'description': 'Master carpenter specializing in custom furniture, cabinet making, and home renovations. Traditional and modern designs available.',
            'profileImage': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
            'portfolioImages': [
                'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=600&h=400&fit=crop',
                'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop'
            ],
            'rating': 4.9,
            'reviewCount': 35,
            'serviceAreas': ['Pune', 'Koregaon Park', 'Aundh'],
            'verified': True,
            'hourlyRate': 500,
            'phone': '+91-9876543214',
            'email': 'vikram.carpenter@email.com',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_006',
            'name': 'Meera Reddy',
            'profession': 'AC Repair',
            'experience': 7,
            'description': 'AC technician certified for all major brands. Services include installation, repair, maintenance, and gas refilling.',
            'profileImage': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
            'portfolioImages': [
                'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop',
                'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop'
            ],
            'rating': 4.8,
            'reviewCount': 22,
            'serviceAreas': ['Hyderabad', 'Gachibowli', 'Hitech City'],
            'verified': True,
            'hourlyRate': 400,
            'phone': '+91-9876543215',
            'email': 'meera.ac@email.com',
            'createdAt': datetime.now()
        }
    ]

    for provider in providers:
        db.collection('providers').document(provider['providerId']).set(provider)

    print(f"👷 Seeded {len(providers)} providers")

def seed_users(db):
    """Seed user accounts"""
    users = [
        {
            'uid': 'user_001',
            'name': 'Arun Kumar',
            'email': 'arun.kumar@email.com',
            'role': 'customer',
            'phone': '+91-9876543216',
            'location': 'Delhi',
            'createdAt': datetime.now()
        },
        {
            'uid': 'user_002',
            'name': 'Sneha Gupta',
            'email': 'sneha.gupta@email.com',
            'role': 'customer',
            'phone': '+91-9876543217',
            'location': 'Mumbai',
            'createdAt': datetime.now()
        }
    ]

    for user in users:
        db.collection('users').document(user['uid']).set(user)

    print(f"👤 Seeded {len(users)} users")

def seed_services(db):
    """Seed services offered by providers"""
    services = [
        {
            'serviceId': 'service_001',
            'providerId': 'prov_001',
            'serviceName': 'Electrical Wiring',
            'category': 'Electrician',
            'description': 'Complete electrical wiring for new constructions or rewiring existing homes',
            'price': 1200,
            'duration': '4-6 hours',
            'createdAt': datetime.now()
        },
        {
            'serviceId': 'service_002',
            'providerId': 'prov_001',
            'serviceName': 'Switch & Socket Installation',
            'category': 'Electrician',
            'description': 'Installation and repair of electrical switches, sockets, and outlets',
            'price': 800,
            'duration': '2-3 hours',
            'createdAt': datetime.now()
        },
        {
            'serviceId': 'service_003',
            'providerId': 'prov_002',
            'serviceName': 'Leak Repair',
            'category': 'Plumber',
            'description': 'Fixing water leaks in pipes, faucets, and toilets',
            'price': 600,
            'duration': '1-2 hours',
            'createdAt': datetime.now()
        },
        {
            'serviceId': 'service_004',
            'providerId': 'prov_002',
            'serviceName': 'Bathroom Plumbing',
            'category': 'Plumber',
            'description': 'Complete bathroom plumbing installation and repair',
            'price': 1500,
            'duration': '6-8 hours',
            'createdAt': datetime.now()
        },
        {
            'serviceId': 'service_005',
            'providerId': 'prov_003',
            'serviceName': 'Interior Painting',
            'category': 'Painter',
            'description': 'Professional interior painting with premium paints',
            'price': 2500,
            'duration': '2-3 days',
            'createdAt': datetime.now()
        },
        {
            'serviceId': 'service_006',
            'providerId': 'prov_004',
            'serviceName': 'Deep Home Cleaning',
            'category': 'Cleaner',
            'description': 'Complete home deep cleaning service',
            'price': 1800,
            'duration': '4-6 hours',
            'createdAt': datetime.now()
        }
    ]

    for service in services:
        db.collection('services').document(service['serviceId']).set(service)

    print(f"🛠️  Seeded {len(services)} services")

def seed_reviews(db):
    """Seed customer reviews"""
    reviews = [
        {
            'providerId': 'prov_001',
            'customerId': 'user_001',
            'rating': 5,
            'comment': 'Excellent work! Rajesh fixed our electrical issues quickly and professionally. Highly recommended.',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_001',
            'customerId': 'user_002',
            'rating': 4,
            'comment': 'Good service, arrived on time and did the job well. Minor delay but overall satisfied.',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_002',
            'customerId': 'user_001',
            'rating': 5,
            'comment': 'Priya is amazing! Fixed our kitchen leak in no time. Very professional and clean.',
            'createdAt': datetime.now()
        },
        {
            'providerId': 'prov_003',
            'customerId': 'user_002',
            'rating': 5,
            'comment': 'Beautiful paint job! Amit transformed our living room. Worth every penny.',
            'createdAt': datetime.now()
        }
    ]

    for review in reviews:
        doc_ref = db.collection('reviews').add(review)

    print(f"⭐ Seeded {len(reviews)} reviews")

def seed_bookings(db):
    """Seed booking records"""
    bookings = [
        {
            'customerId': 'user_001',
            'providerId': 'prov_001',
            'serviceId': 'service_001',
            'bookingDate': '2026-05-15T10:00:00Z',
            'status': 'completed',
            'address': '123 MG Road, Delhi',
            'notes': 'Need wiring for new AC installation',
            'totalAmount': 1200,
            'createdAt': datetime.now()
        },
        {
            'customerId': 'user_002',
            'providerId': 'prov_002',
            'serviceId': 'service_003',
            'bookingDate': '2026-05-20T14:00:00Z',
            'status': 'confirmed',
            'address': '456 Bandra West, Mumbai',
            'notes': 'Kitchen sink leaking',
            'totalAmount': 600,
            'createdAt': datetime.now()
        },
        {
            'customerId': 'user_001',
            'providerId': 'prov_003',
            'serviceId': 'service_005',
            'bookingDate': '2026-05-25T09:00:00Z',
            'status': 'pending',
            'address': '789 Koramangala, Bangalore',
            'notes': 'Living room painting - 2 coats',
            'totalAmount': 2500,
            'createdAt': datetime.now()
        }
    ]

    for booking in bookings:
        doc_ref = db.collection('bookings').add(booking)

    print(f"📅 Seeded {len(bookings)} bookings")

if __name__ == '__main__':
    seed_database()