import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from '../models/User.js';

// Load environment variables
dotenv.config();

/**
 * Create a doctor user account
 * Run: node scripts/createDoctor.js
 *
 * This script creates a user with 'doctor' role
 * Doctors cannot register through the public registration API
 */

const createDoctorAccount = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Doctor account details
    const doctorData = {
      name: 'Dr. Sarah Johnson',
      email: 'doctor@medislot.com',
      phone: '9876543210',
      password: 'doctor123',
      role: 'doctor'
    };

    // Check if doctor already exists
    const existingDoctor = await User.findOne({ email: doctorData.email });
    if (existingDoctor) {
      console.log('⚠️  Doctor account already exists with this email');
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(doctorData.password, salt);

    // Create doctor user
    const doctor = await User.create({
      name: doctorData.name,
      email: doctorData.email,
      phone: doctorData.phone,
      password: hashedPassword,
      role: 'doctor'
    });

    console.log('✅ Doctor account created successfully');
    console.log('\n📋 Doctor Login Credentials:');
    console.log(`  Email: ${doctorData.email}`);
    console.log(`  Password: ${doctorData.password}`);
    console.log(`  Role: ${doctor.role}`);
    console.log('\n⚠️  IMPORTANT: Change the password after first login\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating doctor account:', error.message);
    process.exit(1);
  }
};

createDoctorAccount();
