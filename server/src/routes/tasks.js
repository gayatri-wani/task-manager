import { Router } from 'express';
import Task from '../models/Task.js';
import { requireAuth } from '../middleware.js';

const router = Router();
router.use(requireAuth);

const fields = ['title', 'description', 'category', 'priority', 'status', 'dueDate', 'subtasks'];
const pick = (body = {}) => Object.fromEntries(fields.filter((f) => f in body).map((f) => [f, body[f]]));
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const sorts = { newest: { createdAt: -1 }, due: { dueDate: 1 }, priority: { priority: -1, createdAt: -1 } };

async function findOwned(req) {
  const task = await Task.findOne({ _id: req.params.id, user: req.userId });
  if (!task) throw Object.assign(new Error('Task not found'), { status: 404 });
  return task;
}

router.get('/', async (req, res) => {
  const { search, status, priority, category, sort } = req.query;
  const query = { user: req.userId };
  if (status) query.status = String(status);
  if (priority) query.priority = Number(priority);
  if (category) query.category = String(category);
  if (search) {
    const regex = new RegExp(escapeRegex(String(search)), 'i');
    query.$or = [{ title: regex }, { description: regex }];
  }
  const tasks = await Task.find(query).sort(sorts[sort] || sorts.newest);
  if (sort === 'due') tasks.sort((a, b) => (a.dueDate ?? Infinity) - (b.dueDate ?? Infinity));
  res.json(tasks);
});

router.get('/stats', async (req, res) => {
  const tasks = await Task.find({ user: req.userId }).select('status dueDate category');
  const today = new Date(new Date().toISOString().slice(0, 10));
  const done = tasks.filter((t) => t.status === 'done').length;
  res.json({
    total: tasks.length,
    done,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    overdue: tasks.filter((t) => t.status !== 'done' && t.dueDate && t.dueDate < today).length,
    progress: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
    categories: [...new Set(tasks.map((t) => t.category))].sort()
  });
});

router.get('/:id', async (req, res) => res.json(await findOwned(req)));

router.post('/', async (req, res) => {
  res.status(201).json(await Task.create({ ...pick(req.body), user: req.userId }));
});

router.patch('/:id', async (req, res) => {
  const task = await findOwned(req);
  task.set(pick(req.body));
  res.json(await task.save());
});

router.delete('/:id', async (req, res) => {
  const task = await findOwned(req);
  await task.deleteOne();
  res.status(204).end();
});

export default router;