const Prescription = require('../models/Prescription');
const MedicalRecord = require('../models/MedicalRecord');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const { ErrorHandler, asyncHandler } = require('../utils/errorHandler');

// @route   POST /api/prescriptions
// @desc    Create prescription
// @access  Private/Doctor
exports.createPrescription = asyncHandler(async (req, res, next) => {
  const { patientId, medicines, expiryDate, notes } = req.body;

  // Check if doctor exists
  const doctor = await Doctor.findOne({ userId: req.user.id });
  if (!doctor) {
    return next(new ErrorHandler('Doctor profile not found', 404));
  }

  const prescription = await Prescription.create({
    patientId,
    doctorId: doctor._id,
    medicines,
    expiryDate,
    notes,
  });

  res.status(201).json({
    success: true,
    data: prescription,
  });
});

// @route   GET /api/prescriptions/:id
// @desc    Get prescription by ID
// @access  Private
exports.getPrescription = asyncHandler(async (req, res, next) => {
  const prescription = await Prescription.findById(req.params.id)
    .populate('patientId')
    .populate('doctorId');

  if (!prescription) {
    return next(new ErrorHandler('Prescription not found', 404));
  }

  res.status(200).json({
    success: true,
    data: prescription,
  });
});

// @route   GET /api/prescriptions/patient/:patientId
// @desc    Get all prescriptions for a patient
// @access  Private
exports.getPatientPrescriptions = asyncHandler(async (req, res, next) => {
  const prescriptions = await Prescription.find({ patientId: req.params.patientId })
    .populate('doctorId')
    .sort({ issuedDate: -1 });

  res.status(200).json({
    success: true,
    count: prescriptions.length,
    data: prescriptions,
  });
});

// @route   GET /api/prescriptions/my-prescriptions
// @desc    Get current patient prescriptions
// @access  Private/Patient
exports.getMyPrescriptions = asyncHandler(async (req, res, next) => {
  const patient = await Patient.findOne({ userId: req.user.id });

  if (!patient) {
    return next(new ErrorHandler('Patient profile not found', 404));
  }

  const prescriptions = await Prescription.find({ patientId: patient._id })
    .populate('doctorId')
    .sort({ issuedDate: -1 });

  res.status(200).json({
    success: true,
    count: prescriptions.length,
    data: prescriptions,
  });
});

// @route   PUT /api/prescriptions/:id
// @desc    Update prescription
// @access  Private/Doctor
exports.updatePrescription = asyncHandler(async (req, res, next) => {
  let prescription = await Prescription.findById(req.params.id);

  if (!prescription) {
    return next(new ErrorHandler('Prescription not found', 404));
  }

  prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: prescription,
  });
});

// @route   GET /api/prescriptions/download/:id
// @desc    Download prescription as PDF (placeholder)
// @access  Private
exports.downloadPrescription = asyncHandler(async (req, res, next) => {
  const prescription = await Prescription.findById(req.params.id)
    .populate('patientId')
    .populate('doctorId');

  if (!prescription) {
    return next(new ErrorHandler('Prescription not found', 404));
  }

  // In production, you would generate PDF here
  res.status(200).json({
    success: true,
    message: 'Prescription download link would be generated here',
    data: prescription,
  });
});
