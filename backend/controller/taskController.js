const Task = require('../model/task')

const add_task = async (req, res) => {
  try {
    const { title, description } = req.body
    const task = await Task.create({ title, description })
    res.status(201).json(task)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

const update_status = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const task = await Task.findOne({ id })
    if (!task) return res.status(404).json({ message: 'Task not found' })

    task.status = status
    task.updated_at = new Date()
    await task.save()

    res.json(task)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

const delete_task = async (req, res) => {
  try {
    const { id } = req.params
    await Task.findOneAndDelete({ id })
    res.json({ message: 'Task deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const get_tasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ created_at: -1 })
    res.json(tasks)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = {
  add_task,
  update_status,
  delete_task,
  get_tasks
}
