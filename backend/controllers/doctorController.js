import Doctor from '../models/Doctor.js';
import NodeCache from 'node-cache';

// Initialize cache with 60-second TTL
const cache = new NodeCache({ stdTTL: 60 });
const CACHE_KEY = 'doctors:all';

/**
 * Get all doctors
 * GET /api/v1/doctors
 * Public access
 * Implements caching with X-Cache header
 */
export const getAllDoctors = async (req, res, next) => {
  try {
    // Check cache first
    const cachedDoctors = cache.get(CACHE_KEY);

    if (cachedDoctors) {
      // Cache HIT
      return res.status(200)
        .set('X-Cache', 'HIT')
        .json({
          success: true,
          count: cachedDoctors.length,
          doctors: cachedDoctors
        });
    }

    // Cache MISS - fetch from database
    const doctors = await Doctor.find();

    // Store in cache
    cache.set(CACHE_KEY, doctors);

    res.status(200)
      .set('X-Cache', 'MISS')
      .json({
        success: true,
        count: doctors.length,
        doctors
      });
  } catch (error) {
    next(error);
  }
};

/**
 * Update doctor availability
 * PATCH /api/v1/doctors/:id
 * Doctor access only
 * Invalidates cache on update
 */
export const updateDoctorAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isAvailable } = req.body;

    if (typeof isAvailable !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isAvailable must be a boolean value'
      });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      id,
      { isAvailable },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Invalidate cache
    cache.del(CACHE_KEY);
    console.log('🗑️  Cache invalidated: doctors:all');

    res.status(200).json({
      success: true,
      message: 'Doctor availability updated successfully',
      doctor
    });
  } catch (error) {
    next(error);
  }
};

// Export cache instance for testing
export { cache };
