import { appointmentEmitter } from '../events/appointmentEvents.js';

/**
 * Reminder Listener
 * Listens for 'appointment-booked' events and simulates SMS reminder
 * Simulates 2-second delay for async processing
 */

const reminderListener = (data) => {
  const startTime = new Date().toISOString();
  console.log(`[REMINDER] start - ${startTime}`);
  console.log(`[REMINDER] Processing reminder for appointment: ${data.appointmentNo}`);
  console.log(`[REMINDER] Doctor: ${data.doctorName}, Date: ${data.date}, Time: ${data.timeSlot}`);

  // Simulate async SMS sending with 2-second delay
  setTimeout(() => {
    const endTime = new Date().toISOString();
    console.log(`[REMINDER] done - ${endTime}`);
    console.log(`[REMINDER] SMS reminder sent for appointment ${data.appointmentNo}`);
  }, 2000);
};

/**
 * Register the reminder listener
 * Should be called once during server startup
 */
export const registerReminderListener = () => {
  appointmentEmitter.on('appointment-booked', (data) => {
    try {
      reminderListener(data);
    } catch (error) {
      // Catch listener errors to prevent server crashes
      console.error('[REMINDER] Error processing reminder:', error.message);
    }
  });

  console.log('✅ Reminder listener registered');
};
