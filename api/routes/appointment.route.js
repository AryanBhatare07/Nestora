import express from 'express';
import { cancelAppointment, createAppointment, getLandlordAppointments, getMyAppointments, updateAppointmentStatus } from '../controllers/appointment.controller.js';
import { verifyToken } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/create', verifyToken, createAppointment);
router.get('/my-appointments', verifyToken, getMyAppointments);
router.patch('/cancel/:id', verifyToken, cancelAppointment);
router.get('/landlord-appointments', verifyToken, getLandlordAppointments);

router.patch(
  '/update-status/:id',
  verifyToken,
  updateAppointmentStatus
);

export default router;