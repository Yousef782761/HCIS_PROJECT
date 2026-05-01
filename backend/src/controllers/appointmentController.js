const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Bill = require('../models/Bill');
const { ErrorHandler, asyncHandler } = require('../utils/errorHandler');

// @route   POST /api/appointments
// @desc    Book appointment
// @access  Private/Patient
exports.bookAppointment = asyncHandler(async (req, res, next) => {
  const { doctorId, appointmentDate, appointmentTime, reason } = req.body;

  // Check if patient exists
  const patient = await Patient.findOne({ userId: req.user.id });
  if (!patient) {
    return next(new ErrorHandler('Patient profile not found', 404));
  }

  // Check if doctor exists
  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    return next(new ErrorHandler('Doctor not found', 404));
  }

  // Create appointment
  const appointment = await Appointment.create({
    patientId: patient._id,
    doctorId,
    appointmentDate,
    appointmentTime,
    reason,
    consultationFee: doctor.consultationFee,
  });

  res.status(201).json({
    success: true,
    data: appointment,
  });
});

// @route   GET /api/appointments/:id
// @desc    Get appointment by ID
// @access  Private
exports.getAppointment = asyncHandler(async (req, res, next) => {
  const appointment = await Appointment.findById(req.params.id)
    .populate('patientId')
    .populate('doctorId');

  if (!appointment) {
    return next(new ErrorHandler('Appointment not found', 404));
  }

  res.status(200).json({
    success: true,
    data: appointment,
  });
});

// @route   GET /api/appointments
// @desc    Get all appointments for current user
// @access  Private
exports.getMyAppointments = asyncHandler(async (req, res, next) => {
  let appointments;

  if (req.user.role === 'patient') {
    const patient = await Patient.findOne({ userId: req.user.id });
    appointments = await Appointment.find({ patientId: patient._id })
      .populate('patientId')
      .populate('doctorId')
      .sort({ appointmentDate: 1 });
  } else if (req.user.role === 'doctor') {
    const doctor = await Doctor.findOne({ userId: req.user.id });
    appointments = await Appointment.find({ doctorId: doctor._id })
      .populate('patientId')
      .populate('doctorId')
      .sort({ appointmentDate: 1 });
  }

  res.status(200).json({
    success: true,
    count: appointments.length,
    data: appointments,
  });
});

// @route   PUT /api/appointments/:id
// @desc    Update appointment status
// @access  Private/Doctor
exports.updateAppointment = asyncHandler(async (req, res, next) => {
  const { status, notes } = req.body;

  let appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return next(new ErrorHandler('Appointment not found', 404));
  }

  appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status, notes },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    data: appointment,
  });
});

// @route   GET /api/appointments/doctor/all
// @desc    Get all appointments (Admin only)
// @access  Private/Admin
exports.getAllAppointments = asyncHandler(async (req, res, next) => {
  const appointments = await Appointment.find()
    .populate('patientId')
    .populate('doctorId')
    .sort({ appointmentDate: 1 });

  res.status(200).json({
    success: true,
    count: appointments.length,
    data: appointments,
  });
});

// @route   DELETE /api/appointments/:id
// @desc    Cancel appointment
// @access  Private
exports.cancelAppointment = asyncHandler(async (req, res, next) => {
  const appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status: 'Cancelled' },
    { new: true }
  );

  if (!appointment) {
    return next(new ErrorHandler('Appointment not found', 404));
  }

  res.status(200).json({
    success: true,
    data: appointment,
  });
});
