const express = require('express');
const router = express.Router();
const {
    getAllLoans,
    getLoanById,
    createLoan,
    updateLoanStatus
} = require('../controllers/loansController');
const authenticateToken = require('../middleware/auth');

router.use(authenticateToken);

router.get('/', getAllLoans);
router.get('/:id', getLoanById);
router.post('/', createLoan);
router.put('/:id/status', updateLoanStatus);

module.exports = router;