const express = require('express');
const router = express.Router(); // Use express.Router() to create modular, mountable route handlers

// Import your models (assuming you have Sequelize models defined)
const { OnlineForm, Member, MembershipType, Payment } = require('../models'); // Adjust path as needed

// Middleware (example: logging)
router.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next(); // Call next() to pass control to the next middleware or route handler
});

// -------------------------------------------------------------------
// OnlineForm Routes
// -------------------------------------------------------------------

// GET all online forms
router.get('/online-forms', async (req, res) => {
  try {
    const onlineForms = await OnlineForm.findAll();
    res.json(onlineForms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' }); // 500 Internal Server Error
  }
});

// GET a specific online form by ID
router.get('/online-forms/:id', async (req, res) => {
  try {
    const formId = parseInt(req.params.id);
    const onlineForm = await OnlineForm.findByPk(formId);

    if (onlineForm) {
      res.json(onlineForm);
    } else {
      res.status(404).json({ message: 'Online form not found' }); // 404 Not Found
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST a new online form
router.post('/online-forms', async (req, res) => {
  try {
    const newForm = await OnlineForm.create(req.body); // Assuming req.body contains the form data
    res.status(201).json(newForm); // 201 Created
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' }); // 400 Bad Request
  }
});

// PUT (update) an existing online form
router.put('/online-forms/:id', async (req, res) => {
  try {
    const formId = parseInt(req.params.id);
    const [updated] = await OnlineForm.update(req.body, {  // Returns an array: [number of affected rows]
      where: { formId: formId }
    });

    if (updated) {
      const updatedForm = await OnlineForm.findByPk(formId);
      res.json({ message: 'Online form updated successfully', onlineForm: updatedForm });
    } else {
      res.status(404).json({ message: 'Online form not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid data' });
  }
});

// DELETE an online form
router.delete('/online-forms/:id', async (req, res) => {
  try {
    const formId = parseInt(req.params.id);
    const deleted = await OnlineForm.destroy({
      where: { formId: formId }
    });

    if (deleted) {
      res.json({ message: 'Online form deleted successfully' });
    } else {
      res.status(404).json({ message: 'Online form not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// -------------------------------------------------------------------
// Member Routes (Example - Add similar routes for Member, MembershipType, Payment)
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

// Add more member routes (GET by ID, POST, PUT, DELETE) following the pattern above

// -------------------------------------------------------------------
// Export the router
// -------------------------------------------------------------------
module.exports = router;