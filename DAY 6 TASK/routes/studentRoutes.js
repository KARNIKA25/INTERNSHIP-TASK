const express = require("express");
const Student = require("../model/Student");

const router = express.Router();

router.post("/", async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
});

router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.get("/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json(student);
});

router.patch("/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json(student);
});

router.delete("/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json({ message: "Student deleted" });
});

module.exports = router;
