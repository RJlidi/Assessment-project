const Loan = require('../models/Loan');

// GET /loans?status=['Pending', 'Approved', 'Rejected'] or simply GET /loans
const getAllLoans = async (req, res) => {
  try {
    const { status } = req.query;
    const where = status && ['Pending', 'Approved', 'Rejected'].includes(status)
      ? { status }
      : {};

    const loans = await Loan.findAll({
      where,
      order: [['application_number', 'DESC']]
    });

    res.json(loans);
  } catch (error) {
    console.error('An error occurred while fetching loans:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
}

// GET /loans/:id
const getLoanById = async (req, res) => {
  try {
    const { id } = req.params;
    const loan = await Loan.findByPk(id);

    if (!loan)
      return res.status(404).json({ message: 'Requested loan application was not found' });

    res.json(loan);
  } catch (error) {
    console.error('An error occurred while fetching loan:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
}

// POST /loans
const createLoan = async (req, res) => {
  try {
    const { applicant_name, loan_amount } = req.body;

    if (!applicant_name || !loan_amount)
      return res.status(400).json({ message: 'Applicant name and loan amount were not provided' });

    // loan_amount is of type string, so it needs to be parsed and fixed to two decimal points
    const f_loan_amount = parseFloat(loan_amount).toFixed(2);

    if (isNaN(f_loan_amount))
      return res.status(400).json({ message: 'Loan amount must be a valid number' });

    if (f_loan_amount <= 0)
      return res.status(400).json({ message: 'Loan amount must be greater than 0' });

    const newLoan = await Loan.create({
      applicant_name,
      loan_amount: f_loan_amount,
      status: 'Pending'
    });

    res.status(201).json(newLoan);
  } catch (error) {
    console.error('An error occurred while creating a loan:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
}

// PUT /loans/:id/status
const updateLoanStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (status !== 'Approved' && status !== 'Rejected')
      return res.status(400).json({ message: 'Status can only be either "Approved" or "Rejected"' });

    const loan = await Loan.findByPk(id);

    if (!loan)
      return res.status(404).json({ message: 'Requested loan application was not found' });

    if (loan.status !== 'Pending')
      return res.status(400).json({ message: 'Only pending applications statuses can be modified' });

    await loan.update({ status });

    res.json(loan);
  } catch (error) {
    console.error('An error occurred while updating loan status:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
}

module.exports = {
  getAllLoans,
  getLoanById,
  createLoan,
  updateLoanStatus
};