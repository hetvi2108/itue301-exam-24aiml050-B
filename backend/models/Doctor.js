import mongoose from 'mongoose';

/**
 * Doctor Schema
 * Stores doctor information and consultation fees
 */
const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Doctor name is required'],
    trim: true
  },
  specialization: {
    type: String,
    required: [true, 'Specialization is required'],
    trim: true
  },
  consultationFee: {
    type: Number,
    required: [true, 'Consultation fee is required'],
    min: [100, 'Consultation fee must be at least ₹100'],
    max: [5000, 'Consultation fee cannot exceed ₹5000']
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Compound index for caching optimization (not strictly required but good practice)
doctorSchema.index({ isAvailable: 1 });

const Doctor = mongoose.model('Doctor', doctorSchema);

export default Doctor;
