const db = require("../config/db");

exports.getTasks = (req, res) => {
  // Retrieve tasks belonging to the user, or tasks that are public/seeded (user_id IS NULL)
  const sql = "SELECT * FROM tasks WHERE user_id = ? OR user_id IS NULL ORDER BY created_at DESC";

  db.query(sql, [req.user.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};

exports.createTask = (req, res) => {
  const { title, description, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required." });
  }

  const sql = "INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)";

  db.query(sql, [title, description, status, req.user.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Task Added Successfully",
      id: result.insertId
    });
  });
};

exports.updateTask = (req, res) => {
  const id = req.params.id;

  // Complete tasks that belong to the current user, or any public task template
  const sql = "UPDATE tasks SET status='Completed' WHERE id=? AND (user_id=? OR user_id IS NULL)";

  db.query(sql, [id, req.user.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found or unauthorized." });
    }

    res.json({
      message: "Task Completed"
    });
  });
};

exports.deleteTask = (req, res) => {
  const id = req.params.id;

  // Delete tasks that belong to the current user, or any public task template
  const sql = "DELETE FROM tasks WHERE id=? AND (user_id=? OR user_id IS NULL)";

  db.query(sql, [id, req.user.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found or unauthorized." });
    }

    res.json({
      message: "Task Deleted Successfully"
    });
  });
};