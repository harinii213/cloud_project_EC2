const express = require("express");
const router = express.Router();

const StudentController = require("../controller/studentcontroller");
const logger = require("../middleware/studentmiddleware");

router.get("/", logger, StudentController.getStudents);
router.post("/add", logger, StudentController.addStudent);
router.put("/update/:id", logger, StudentController.updateStudent);
router.delete("/delete/:id", logger, StudentController.deleteStudent);
module.exports = router;
