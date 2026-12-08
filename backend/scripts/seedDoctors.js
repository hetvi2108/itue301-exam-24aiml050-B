import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Doctor from '../models/Doctor.js';

// Load environment variables
dotenv.config();

/**
 * Seed doctors into the database
 * Run: node scripts/seedDoctors.js
 */

const doctors = [
  {
    name: 'Dr. Rajesh Kumar',
    specialization: 'Cardiologist',
    consultationFee: 800,
    isAvailable: true
  },
  {
    name: 'Dr. Priya Sharma',
    specialization: 'Dermatologist',
    consultationFee: 600,
    isAvailable: true
  },
  {
    name: 'Dr. Amit Patel',
    specialization: 'Orthopedic',
    consultationFee: 1000,
    isAvailable: false // Unavailable doctor for testing
  },
  {
    name: 'Dr. Neha Desai',
    specialization: 'Pediatrician',
    consultationFee: 500,
    isAvailable: true
  },
  {
    name: 'Dr. Vikram Singh',
    specialization: 'General Physician',
    consultationFee: 400,
    isAvailable: true
  }
];

const seedDoctors = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing doctors
    await Doctor.deleteMany({});
    console.log('🗑️  Cleared existing doctors');

    // Insert new doctors
    const createdDoctors = await Doctor.insertMany(doctors);
    console.log(`✅ ${createdDoctors.length} doctors seeded successfully`);

    console.log('\n📋 Seeded Doctors:');
    createdDoctors.forEach(doctor => {
      console.log(`  - ${doctor.name} (${doctor.specialization}) - ₹${doctor.consultationFee} - Available: ${doctor.isAvailable}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding doctors:', error.message);
    process.exit(1);
  }
};

seedDoctors();
