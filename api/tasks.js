import express from "express";
const router = express.Router();
export default router;
import {
  createTask,
  getTasks,
  updateTasks,
  deleteTasks,
  getTasksById,
} from "#db/queries/tasks";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";
router.use(requireUser);

router
  .route("/")
  .get(async (req, res) => {
    const tasks = await getTasks(req.user.id);
    res.send(tasks);
  })
  .post(requireBody(["title", "done"]), async (req, res) => {
    const { title, done } = req.body;
    const task = await createTask(title, done, req.user.id);
    res.status(201).send(task);
  });
router.param("id", async (req, res, next, id) => {
  const task = await getTasksById(id);
  if (!task) return res.status(404).send("Task not found.");

  req.task = task;
  next();
});

router
  .route("/:id")
  .put(requireBody(["title", "done"]), async (req, res) => {
    if (req.user.id !== req.task.user_id) {
      return res.status(403).send("Not authorized to change this task");
    }
    const { title, done } = req.body;
    const task = await updateTasks(req.task.id, title, done);
    res.send(task);
  })
  .delete(async (req, res) => {
    if (req.user.id !== req.task.user_id) {
      return res.status(403).send("Not authorized to change this task");
    }
    const task = await deleteTasks(req.task.id);
    res.status(204).send(task);
  });
