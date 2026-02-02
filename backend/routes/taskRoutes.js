const express = require("express")
const {
  add_task,
  update_status,
  delete_task,
  get_tasks
} = require("../controller/taskController")

const router = express.Router()

router.post("/", add_task)
router.get("/", get_tasks)
router.patch("/:id", update_status)
router.delete("/:id", delete_task)

module.exports = router
