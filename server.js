const express = require('express');
const app = express();
app.use(express.json());

let tasks = [];
let nextId = 1;

// US-02: List Tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// US-01: Create Task
app.post('/tasks', (req, res) => {
  const { title, description } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newTask = {
    id: nextId++,
    title,
    description: description || '',
    status: 'pending'
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`TaskPulse server running on port ${PORT}`);
  });
}

module.exports = app;
