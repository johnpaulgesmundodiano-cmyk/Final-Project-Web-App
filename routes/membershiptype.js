const express = require('express');
const router = express.Router();

// Import the MembershipType model (assuming you have a Sequelize model defined)
const { MembershipType } = require('../models'); // Adjust the path as needed

// Middleware (example: authorization - replace with your actual authorization logic)
const authorize = (req, res, next) => {
  // In a real application, you would check user roles or permissions
  // For this example, we'll just assume all requests are authorized
  console.log('Authorization check passed (replace with real logic)');
  next();
};

// Apply the authorization middleware to all membership type routes
router.use('/membership-types', authorize); // Protect all /membership-types routes

// -------------------------------------------------------------------
// MembershipType Routes
// -------------------------------------------------------------------

// GET all membership types
router.get('/membership-types', async (req, res) => {
  try {
    const membershipTypes = await MembershipType.findAll();
    res.json(membershipTypes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET a specific membership type by ID
router.get('/membership-types/:id', async (req, res) => {
  try {
    const membershipTypeId = parseInt(req.params.id);
    const membershipType = await MembershipType.findByPk(membershipTypeId);

    if (membershipType) {
      res.json(membershipType);
    } else {
      res.status(404).json({ message: 'Membership type not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST a new membership type
router.post('/membership-types', async (req, res) => {
  try {
    const newMembershipType = await MembershipType.create(req.body); // Assuming req.body contains membership type data
    res.status(201).json(newMembershipType);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' });
  }
});

// PUT (update) an existing membership type
router.put('/membership-types/:id', async (req, res) => {
  try {
    const membershipTypeId = parseInt(req.params.id);
    const [updated] = await MembershipType.update(req.body, {
      where: { membershipTypeId: membershipTypeId }
    });

    if (updated) {
      const updatedMembershipType = await MembershipType.findByPk(membershipTypeId);
      res.json({ message: 'Membership type updated successfully', membershipType: updatedMembershipType });
    } else {
      res.status(404).json({ message: 'Membership type not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' });
  }
});

// DELETE a membership type
router.delete('/membership-types/:id', async (req, res) => {
  try {
    const membershipTypeId = parseInt(req.params.id);
    const deleted = await MembershipType.destroy({
      where: { membershipTypeId: membershipTypeId }
    });

    if (deleted) {
      res.json({ message: 'Membership type deleted successfully' });
    } else {
      res.status(404).json({ message: 'Membership type not found' });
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