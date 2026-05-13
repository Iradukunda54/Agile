const express = require('express');
const app = express();
app.use(express.json());

// Logging Middleware (Process Improvement)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

let tasks = [];
let nextId = 1;

// Monitoring Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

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

// US-03: Complete Task
app.patch('/tasks/:id/complete', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  task.status = 'completed';
  res.json(task);
});

// US-04: Delete Task
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`TaskPulse server running on port ${PORT}`);
  });
}

module.exports = app;
