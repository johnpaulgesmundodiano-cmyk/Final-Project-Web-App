const express = require('express');
const router = express.Router();

// Import the Member model (assuming you have a Sequelize model defined)
const { Member } = require('../models'); // Adjust the path as needed

// Middleware (example: authentication - replace with your actual authentication logic)
const authenticate = (req, res, next) => {
  // In a real application, you would check for a valid token or session
  // For this example, we'll just assume all requests are authenticated
  console.log('Authentication check passed (replace with real logic)');
  next();
};

// Apply the authentication middleware to all member routes
router.use('/members', authenticate); // Protect all /members routes

// -------------------------------------------------------------------
// Member Routes
// -------------------------------------------------------------------

// GET all members
router.get('/members', async (req, res) => {
  try {
    const members = await Member.findAll();
    res.json(members);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET a specific member by ID
router.get('/members/:id', async (req, res) => {
  try {
    const memberId = parseInt(req.params.id);
    const member = await Member.findByPk(memberId);

    if (member) {
      res.json(member);
    } else {
      res.status(404).json({ message: 'Member not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST a new member
router.post('/members', async (req, res) => {
  try {
    const newMember = await Member.create(req.body); // Assuming req.body contains member data
    res.status(201).json(newMember);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' });
  }
});

// PUT (update) an existing member
router.put('/members/:id', async (req, res) => {
  try {
    const memberId = parseInt(req.params.id);
    const [updated] = await Member.update(req.body, {
      where: { memberId: memberId }
    });

    if (updated) {
      const updatedMember = await Member.findByPk(memberId);
      res.json({ message: 'Member updated successfully', member: updatedMember });
    } else {
      res.status(404).json({ message: 'Member not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' });
  }
});

// DELETE a member
router.delete('/members/:id', async (req, res) => {
  try {
    const memberId = parseInt(req.params.id);
    const deleted = await Member.destroy({
      where: { memberId: memberId }
    });

    if (deleted) {
      res.json({ message: 'Member deleted successfully' });
    } else {
      res.status(404).json({ message: 'Member not found' });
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