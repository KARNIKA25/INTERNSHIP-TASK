const express = require("express");
const Faculty = require("../model/Faculty");

const router = express.Router();

router.post("/", async (req, res) => {
  const faculty = await Faculty.create(req.body);
  res.status(201).json(faculty);
});

router.get("/", async (req, res) => {
  const faculty = await Faculty.find();
  res.json(faculty);
});

router.get("/:id", async (req, res) => {
  const member = await Faculty.findById(req.params.id);
  if (!member) {
    return res.status(404).json({ error: "Faculty member not found" });
  }
  res.json(member);
});

router.patch("/:id", async (req, res) => {
  const member = await Faculty.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!member) {
    return res.status(404).json({ error: "Faculty member not found" });
  }
  res.json(member);
});

router.delete("/:id", async (req, res) => {
  const member = await Faculty.findByIdAndDelete(req.params.id);
  if (!member) {
    return res.status(404).json({ error: "Faculty member not found" });
  }
  res.json({ message: "Faculty member deleted" });
});

module.exports = router;
