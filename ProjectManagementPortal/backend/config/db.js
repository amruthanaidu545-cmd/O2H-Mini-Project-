const mysql = require("mysql2");
console.log("Loading db.js...");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "@Saii.513",
  database: "taskdb"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("MySQL Connected");

  // Create users table
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.query(createUsersTable, (err) => {
    if (err) {
      console.error("Error creating users table:", err);
      return;
    }
    console.log("Users table verified");

    // Add user_id column to tasks table if it does not exist
    db.query("SHOW COLUMNS FROM tasks LIKE 'user_id'", (err, results) => {
      if (err) {
        console.error("Error checking tasks columns:", err);
        return;
      }

      if (results.length === 0) {
        const alterTasksTable = `
          ALTER TABLE tasks 
          ADD COLUMN user_id INT NULL,
          ADD CONSTRAINT fk_tasks_users FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        `;
        db.query(alterTasksTable, (err) => {
          if (err) {
            console.error("Error adding user_id column to tasks:", err);
          } else {
            console.log("Tasks table altered to include user_id foreign key");
          }
        });
      } else {
        console.log("Tasks table schema verified");
      }
    });
  });
});

module.exports = db;