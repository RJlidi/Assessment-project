const sequelize = require('../config/database');
const User = require('../models/User');
const Loan = require('../models/Loan');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    // This is used to create both users and loan_applications tables
    // Drop them and recreate them if they already exist
    await sequelize.sync({ force: true });
    console.log('Synced database');

    const passowrd = await bcrypt.hash('admin123', 10);
    await User.create({
      username: 'admin',
      password: passowrd,
      role: 'branch_manager'
    });

    console.log('Users table has been seeded successfully');
    await Loan.bulkCreate([
      {
        applicant_name: 'Ali Ahmad',
        loan_amount: 25020,
        status: 'Pending'
      },
      {
        applicant_name: 'Rayane Jlidi',
        loan_amount: 29000,
        status: 'Pending'
      },
      {
        applicant_name: 'Ghazi Alabbar',
        loan_amount: 15000.25,
        status: 'Approved'
      },
      {
        applicant_name: 'Aziz Alasfour',
        loan_amount: 80000.75,
        status: 'Rejected'
      },
      {
        applicant_name: 'Mohamed Saeed',
        loan_amount: 4300,
        status: 'Pending'
      },
    ]);

    console.log('Loan applications table has been seeded successfully');
  } catch (error) {
    console.error('Error seeding database: ', error);
  } finally {
    await sequelize.close();
  }
};

seedDatabase();