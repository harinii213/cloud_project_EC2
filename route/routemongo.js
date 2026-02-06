const express = require("express");
const router = express.Router();

const StudentController = require("../controller/controllermongo");
const {logger,validationStudent } = require("../middleware/middlewaremongo");

router.get("/", logger, StudentController.getStudents);
router.post("/add", logger, validationStudent, StudentController.addStudent);

module.exports = router;
