let tasks = [];
let nextId = 1;

exports.getAll = (req, res) => {
  res.json(tasks);
};

exports.create = (req, res) => {
  const { title, description } = req.body;
  const task = { id: nextId++, title, description, completed: false };
  tasks.push(task);
  res.status(201).json(task);
};

exports.getById = (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
};

exports.update = (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  const { title, description, completed } = req.body;
  if (title) task.title = title;
  if (description) task.description = description;
  if (completed !== undefined) task.completed = completed;
  res.json(task);
};

exports.delete = (req, res) => {
  tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
  res.status(204).send();
};