const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: '../../.env' });

// Import models
const User = require('../models/User');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hcms');
    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    // await User.deleteMany({});
    // await Patient.deleteMany({});
    // await Doctor.deleteMany({});
    // console.log('Cleared existing data');

    // Check if demo users already exist
    const adminExists = await User.findOne({ email: 'admin@hcms.com' });
    const doctorExists = await User.findOne({ email: 'doctor@hcms.com' });
    const patientExists = await User.findOne({ email: 'patient@hcms.com' });

    if (adminExists && doctorExists && patientExists) {
      console.log('⚠️  Demo accounts already exist. Skipping seeding.');
      await mongoose.connection.close();
      return;
    }

    // Hash passwords
    const adminPassword = await bcryptjs.hash('admin123', 10);
    const doctorPassword = await bcryptjs.hash('doctor123', 10);
    const patientPassword = await bcryptjs.hash('patient123', 10);

    // Create Admin User
    if (!adminExists) {
      const adminUser = new User({
        email: 'admin@hcms.com',
        password: adminPassword,
        firstName: 'Admin',
        lastName: 'User',
        phone: '1234567890',
        role: 'admin',
        isActive: true,
      });
      await adminUser.save();
      console.log('✅ Admin user created: admin@hcms.com');
    }

    // Create Doctor User & Profile
    if (!doctorExists) {
      const doctorUser = new User({
        email: 'doctor@hcms.com',
        password: doctorPassword,
        firstName: 'John',
        lastName: 'Doe',
        phone: '9876543210',
        role: 'doctor',
        isActive: true,
      });
      await doctorUser.save();

      const doctorProfile = new Doctor({
        userId: doctorUser._id,
        specialization: 'Cardiology',
        licenseNumber: 'LIC123456',
        experience: 10,
        qualifications: ['MD', 'Board Certified'],
        hospital: 'City Medical Center',
        consultationFee: 50,
        isVerified: true,
      });
      await doctorProfile.save();
      console.log('✅ Doctor user created: doctor@hcms.com');
    }

    // Create Patient User & Profile
    if (!patientExists) {
      const patientUser = new User({
        email: 'patient@hcms.com',
        password: patientPassword,
        firstName: 'Jane',
        lastName: 'Smith',
        phone: '5555555555',
        role: 'patient',
        isActive: true,
      });
      await patientUser.save();

      const patientProfile = new Patient({
        userId: patientUser._id,
        dateOfBirth: new Date('1990-05-15'),
        gender: 'Female',
        bloodGroup: 'O+',
        address: '123 Main Street',
        city: 'Springfield',
        state: 'IL',
        zipCode: '62701',
        allergies: ['Penicillin'],
        currentMedications: [],
        emergencyContact: {
          name: 'John Smith',
          phone: '5555555556',
          relation: 'Brother',
        },
      });
      await patientProfile.save();
      console.log('✅ Patient user created: patient@hcms.com');
    }

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\nDemo Accounts:');
    console.log('- Admin: admin@hcms.com / admin123');
    console.log('- Doctor: doctor@hcms.com / doctor123');
    console.log('- Patient: patient@hcms.com / patient123');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
