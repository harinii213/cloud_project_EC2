const db = require("../data/db");

exports.getStudents = (req, res) => {
  db.query("SELECT * FROM demo_kec", (err, results) => {
    if (err) {
      console.error("Error fetching students:", err.message);
      res.status(500).send({ error: "Internal Server Error" });
    }

    res.json(results);
  });
};

exports.addStudent = (req, res) => {
  const { name, email, phone } = req.body;

  db.query(
    "INSERT INTO demo_kec (name, dept) VALUES (?, ?)",
  [name, phone],
    (err, results) => {
      if (err) {
        console.error("Error adding student:", err.message);
        res.status(500).send({ error: "Internal Server Error" });
      }

      res.json({
        message: "Student added successfully",
        id: results.insertId,
      });
    },
  );
};
//put
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, dept } = req.body;
  const query = "UPDATE demo_kec SET name = ?, dept = ? WHERE id = ?";
  db.query(query, [name, dept, id], (err, results) => {
    if (err) {
        console.error("Error updating student:", err.message);
        return res.status(500).json({ error: "Internal Server Error" });
    }
    if (results.affectedRows === 0) {
        return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Student updated successfully" });
  });
};

//delete
exports.deleteStudent = (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM demo_kec WHERE id = ?";

  db.query(query, [id], (err, results) => { 
    if (err) {
      console.error("Error deleting student:", err.message);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  });
};