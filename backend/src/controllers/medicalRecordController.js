const MedicalRecord = require('../models/MedicalRecord');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const { ErrorHandler, asyncHandler } = require('../utils/errorHandler');

// @route   POST /api/medical-records
// @desc    Create medical record
// @access  Private/Doctor
exports.createMedicalRecord = asyncHandler(async (req, res, next) => {
  const { patientId, diagnosis, symptoms, treatmentPlan, vitals, labResults, followUpDate } =
    req.body;

  // Check if doctor exists
  const doctor = await Doctor.findOne({ userId: req.user.id });
  if (!doctor) {
    return next(new ErrorHandler('Doctor profile not found', 404));
  }

  const medicalRecord = await MedicalRecord.create({
    patientId,
    doctorId: doctor._id,
    diagnosis,
    symptoms: symptoms || [],
    treatmentPlan,
    vitals: vitals || {},
    labResults: labResults || [],
    followUpDate,
  });

  res.status(201).json({
    success: true,
    data: medicalRecord,
  });
});

// @route   GET /api/medical-records/:id
// @desc    Get medical record by ID
// @access  Private
exports.getMedicalRecord = asyncHandler(async (req, res, next) => {
  const record = await MedicalRecord.findById(req.params.id)
    .populate('patientId')
    .populate('doctorId');

  if (!record) {
    return next(new ErrorHandler('Medical record not found', 404));
  }

  res.status(200).json({
    success: true,
    data: record,
  });
});

// @route   GET /api/medical-records/patient/:patientId
// @desc    Get all medical records for a patient
// @access  Private
exports.getPatientMedicalRecords = asyncHandler(async (req, res, next) => {
  const records = await MedicalRecord.find({ patientId: req.params.patientId })
    .populate('doctorId')
    .sort({ visitDate: -1 });

  res.status(200).json({
    success: true,
    count: records.length,
    data: records,
  });
});

// @route   GET /api/medical-records/my-records
// @desc    Get current patient medical records
// @access  Private/Patient
exports.getMyMedicalRecords = asyncHandler(async (req, res, next) => {
  const patient = await Patient.findOne({ userId: req.user.id });

  if (!patient) {
    return next(new ErrorHandler('Patient profile not found', 404));
  }

  const records = await MedicalRecord.find({ patientId: patient._id })
    .populate('doctorId')
    .sort({ visitDate: -1 });

  res.status(200).json({
    success: true,
    count: records.length,
    data: records,
  });
});

// @route   PUT /api/medical-records/:id
// @desc    Update medical record
// @access  Private/Doctor
exports.updateMedicalRecord = asyncHandler(async (req, res, next) => {
  let record = await MedicalRecord.findById(req.params.id);

  if (!record) {
    return next(new ErrorHandler('Medical record not found', 404));
  }

  record = await MedicalRecord.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: record,
  });
});
