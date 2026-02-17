const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
const PORT = process.env.PORT || 3000;

/* ---------------- MIDDLEWARE ---------------- */
app.use(express.json());

/* ---------------- DATA ---------------- */
const users = [
  { name: "ABDUL HAQUE", university: "SUxCG 714", uid: "108444", totalSubjects: 14, bonus: 20, attendance: 80 },
  { name: "ADITYA KUMAR", university: "SUxCG 702", uid: "108716", totalSubjects: 14, bonus: 20, attendance: 80 },
  { name: "AMAN KUMAR", university: "SUxCG 702", uid: "108500", totalSubjects: 14, bonus: 20, attendance: 80 },
  { name: "AMRIT RAJ", university: "SUxCG 702", uid: "108587", totalSubjects: 14, bonus: 20, attendance: 80 }
];

/* ---------------- HELPERS ---------------- */
function findStudent(uid) {
  if (!/^\d+$/.test(uid)) {
    return { error: "Invalid UID format", status: 400 };
  }
  const student = users.find(s => s.uid === uid);
  if (!student) {
    return { error: "Student not found", status: 404 };
  }
  return { student, status: 200 };
}

/* ---------------- ROUTES ---------------- */
// Get all students (list endpoint)
app.get("/users", (req, res) => {
  res.json(users);
});

// Get student by UID
app.get("/user/:uid", (req, res) => {
  const result = findStudent(req.params.uid);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json(result.student);
});

// Find student by UID in request body
app.post("/user", (req, res) => {
  const result = findStudent(req.body.uid);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json(result.student);
});

// Update student details (partial update allowed)
app.put("/user/:uid", (req, res) => {
  const result = findStudent(req.params.uid);
  if (result.error) return res.status(result.status).json({ error: result.error });

  const student = result.student;

  // Update only provided fields
  Object.keys(req.body).forEach(key => {
    if (student.hasOwnProperty(key) && req.body[key] !== undefined) {
      student[key] = req.body[key];
    }
  });

  res.json(student);
});

// Create new student
app.post("/user/new", (req, res) => {
  const { name, university, uid, totalSubjects, bonus, attendance } = req.body;

  if (!uid || !/^\d+$/.test(uid)) {
    return res.status(400).json({ error: "Invalid UID format" });
  }

  if (users.find(s => s.uid === uid)) {
    return res.status(409).json({ error: "Student already exists" });
  }

  const newStudent = { name, university, uid, totalSubjects, bonus, attendance };
  users.push(newStudent);
  res.status(201).json(newStudent);
});

/* ---------------- 404 HANDLER ---------------- */
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

/* ---------------- SERVER ---------------- */
app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});