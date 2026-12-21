const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tiêu đề công việc là bắt buộc'],
      trim: true,
      maxlength: [150, 'Tiêu đề tối đa 150 ký tự']
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: [1000, 'Mô tả tối đa 1000 ký tự']
    },
    dueDate: {
      type: Date,
      required: [true, 'Thời hạn công việc là bắt buộc']
    },
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Mức độ ưu tiên chỉ nhận: low, medium, high'
      },
      default: 'medium'
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'in-progress', 'completed'],
        message: 'Trạng thái chỉ nhận: pending, in-progress, completed'
      },
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Task', taskSchema);