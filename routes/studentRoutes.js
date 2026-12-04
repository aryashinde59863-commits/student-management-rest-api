const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.post('/', studentController.registerStudent);       // Navin add karayla
router.get('/', studentController.getAllStudents);         // Sagla data baghayla
router.get('/:id', studentController.getStudentById);      // Ekach student baghayla
router.put('/:id', studentController.updateStudent);       // Update karayla
router.delete('/:id', studentController.deleteStudent);    // Delete karayla

module.exports = router;