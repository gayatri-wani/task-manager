import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 2000, default: '' },
    category: { type: String, trim: true, maxlength: 40, default: 'General' },
    priority: { type: Number, enum: [1, 2, 3], default: 2 },
    status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
    dueDate: { type: Date, default: null },
    subtasks: [{ title: { type: String, required: true, maxlength: 200 }, done: { type: Boolean, default: false } }]
  },
  { timestamps: true }
);

export default mongoose.model('Task', taskSchema);