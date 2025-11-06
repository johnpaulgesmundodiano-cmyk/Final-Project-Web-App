const express = require('express');
const router = express.Router();

// Import the Payment model (assuming you have a Sequelize model defined)
const { Payment } = require('../models'); // Adjust the path as needed

// Middleware (example: authentication and authorization)
const authenticate = (req, res, next) => {
  // Replace with your actual authentication logic (e.g., JWT verification)
  console.log('Authentication check passed (replace with real logic)');
  next();
};

const authorize = (req, res, next) => {
  // Replace with your actual authorization logic (e.g., checking user roles)
  console.log('Authorization check passed (replace with real logic)');
  next();
};

// Apply authentication and authorization to all payment routes
router.use('/payments', authenticate, authorize); // Protect all /payments routes

// -------------------------------------------------------------------
// Payment Routes
// -------------------------------------------------------------------

// GET all payments
router.get('/payments', async (req, res) => {
  try {
    const payments = await Payment.findAll();
    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET a specific payment by ID
router.get('/payments/:id', async (req, res) => {
  try {
    const paymentId = parseInt(req.params.id);
    const payment = await Payment.findByPk(paymentId);

    if (payment) {
      res.json(payment);
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST a new payment
router.post('/payments', async (req, res) => {
  try {
    const newPayment = await Payment.create(req.body); // Assuming req.body contains payment data
    res.status(201).json(newPayment);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' });
  }
});

// PUT (update) an existing payment
router.put('/payments/:id', async (req, res) => {
  try {
    const paymentId = parseInt(req.params.id);
    const [updated] = await Payment.update(req.body, {
      where: { paymentId: paymentId }
    });

    if (updated) {
      const updatedPayment = await Payment.findByPk(paymentId);
      res.json({ message: 'Payment updated successfully', payment: updatedPayment });
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' });
  }
});

// DELETE a payment
router.delete('/payments/:id', async (req, res) => {
  try {
    const paymentId = parseInt(req.params.id);
    const deleted = await Payment.destroy({
      where: { paymentId: paymentId }
    });

    if (deleted) {
      res.json({ message: 'Payment deleted successfully' });
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// -------------------------------------------------------------------
// Export the router
// -------------------------------------------------------------------
module.exports = router;