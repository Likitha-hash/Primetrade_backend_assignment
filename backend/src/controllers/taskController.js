const { Task } = require('../models');

exports.createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const task = await Task.create({ title, description, userId: req.user.id });
    res.status(201).json(task);
  } catch (err) { next(err); }
};

exports.listTasks = async (req, res, next) => {
  try {
    // admin can see all; user sees own tasks
    const where = req.user.role === 'admin' && req.query.all === 'true' ? {} : { userId: req.user.id };
    const tasks = await Task.findAll({ where });
    res.json(tasks);
  } catch (err) { next(err); }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    res.json(task);
  } catch (err) { next(err); }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.update(req.body);
    res.json(task);
  } catch (err) { next(err); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
