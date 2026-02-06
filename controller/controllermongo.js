const Student = require("../mongodb_data/model");

// POST - add student
exports.addStudent = async (req, res) => {
  const { name, password } = req.body;

  try {
    const newStudent = new Student({ name, password });
    await newStudent.save();

    res.status(201).json({
      message: "Student added successfully",
      data: newStudent
    });
  } catch (err) {
    res.status(500).json({
      message: "Error adding student",
      error: err.message
    });
  }
};

// GET - fetch all students
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      message: "Students fetched successfully",
      data: students
    });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching students",
      error: err.message
    });
  }
};
