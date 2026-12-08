import { EventEmitter } from 'events';

/**
 * Custom EventEmitter class for appointment events
 * Extends Node.js EventEmitter
 */
class AppointmentEventEmitter extends EventEmitter {}

// Create and export a single shared instance
const appointmentEmitter = new AppointmentEventEmitter();

export { appointmentEmitter };
