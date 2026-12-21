const mongoose = require('mongoose');
const Task = require('../models/Task');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const getTasks = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi lấy danh sách công việc',
      error: err.message
    });
  }
};

const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ'
      });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    return res.status(200).json({
      success: true,
      data: task
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xem chi tiết công việc',
      error: err.message
    });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu thông tin bắt buộc: title và dueDate'
      });
    }

    const parsedDate = new Date(dueDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Thời hạn (dueDate) không đúng định dạng ngày hợp lệ'
      });
    }

    const task = await Task.create({
      title,
      description,
      dueDate: parsedDate,
      priority,
      status
    });

    return res.status(201).json({
      success: true,
      message: 'Thêm công việc thành công',
      data: task
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu công việc không hợp lệ',
        errors: Object.values(err.errors).map((e) => e.message)
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi thêm công việc',
      error: err.message
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ'
      });
    }

    if (req.body.dueDate !== undefined) {
      const parsedDate = new Date(req.body.dueDate);
      if (Number.isNaN(parsedDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Thời hạn (dueDate) không đúng định dạng ngày hợp lệ'
        });
      }
      req.body.dueDate = parsedDate;
    }

    const updated = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để cập nhật'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: updated
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu cập nhật không hợp lệ',
        errors: Object.values(err.errors).map((e) => e.message)
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi cập nhật công việc',
      error: err.message
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ'
      });
    }

    const deleted = await Task.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để xóa'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công',
      data: deleted
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xóa công việc',
      error: err.message
    });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};