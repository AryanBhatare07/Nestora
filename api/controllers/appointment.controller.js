import Appointment from "../models/appointment.model.js";
import Listing from "../models/listing.model.js";
import User from "../models/user.model.js";

// Create appointment
export const createAppointment = async (req, res, next) => {
  try {
    const { listingRef, appointmentDate, appointmentTime } = req.body;

    if (!listingRef || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const appointment = await Appointment.create({
      userRef: req.user.id,
      listingRef,
      appointmentDate,
      appointmentTime,
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      userRef: req.user.id,
    }).sort({ createdAt: -1 });

    const appointmentsWithListing = await Promise.all(
      appointments.map(async (appointment) => {
        const listing = await Listing.findById(appointment.listingRef);

        return {
          ...appointment.toObject(),
          listing,
        };
      }),
    );

    res.status(200).json({
      success: true,
      appointments: appointmentsWithListing,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      userRef: req.user.id,
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    if (appointment.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Appointment already cancelled",
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    next(error);
  }
};

export const getLandlordAppointments = async (req, res, next) => {
  try {
    const listings = await Listing.find({ userRef: req.user.id });
    const listingIds = listings.map((listing) => listing._id.toString());

    const appointments = await Appointment.find({
      listingRef: { $in: listingIds },
    }).sort({ createdAt: -1 });

    const appointmentsWithDetails = await Promise.all(
      appointments.map(async (appointment) => {
        const listing = listings.find(
          (item) => item._id.toString() === appointment.listingRef,
        );

        const customer = await User.findById(appointment.userRef).select(
          "username",
        );

        return {
          ...appointment.toObject(),
          listing,
          customer,
        };
      }),
    );

    res.status(200).json({
      success: true,
      appointments: appointmentsWithDetails,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!["confirmed", "cancelled"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment status",
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    const listing = await Listing.findOne({
      _id: appointment.listingRef,
      userRef: req.user.id,
    });

    if (!listing) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this appointment",
      });
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      success: true,
      message: `Appointment ${status} successfully`,
      appointment,
    });
  } catch (error) {
    next(error);
  }
};
