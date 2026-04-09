const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// Replace with your MongoDB connection string
const mongoURI = "mongodb://localhost:27017/student_placement_db";

app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("MongoDB connection error:", err));

// Define Student schema
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  datePlaced: { type: Date, default: Date.now },
});

// Create Student model
const Student = mongoose.model("Student", studentSchema);

// Add a student record
app.post("/students", async (req, res) => {
  try {
    const { name, company } = req.body;

    if (!name || !company) {
      return res.status(400).json({ error: "Name and Company are required" });
    }

    const student = new Student({ name, company });
    await student.save();

    res.status(201).json({ message: "Student placement record added", student });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get all student placement records
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ datePlaced: -1 }); // latest first
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});