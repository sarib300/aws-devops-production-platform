import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (event) => {
    event.preventDefault();

    if (!title.trim()) return;

    try {
      await axios.post(API_URL, {
        title,
        description,
        status: "todo"
      });

      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  const updateTask = async (id, status) => {
    try {
      await axios.put(`${API_URL}/${id}`, { status });
      fetchTasks();
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  return (
    <main className="container">
      <h1>DevOps Task Manager</h1>

      <p className="subtitle">
        MERN application built for a production-style CI/CD platform.
      </p>

      <form onSubmit={createTask} className="task-form">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <section className="tasks">
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          tasks.map((task) => (
            <article className="task" key={task._id}>
              <div>
                <h2>{task.title}</h2>
                <p>{task.description}</p>
                <strong>Status: {task.status}</strong>
              </div>

              <div className="actions">
                <select
                  value={task.status}
                  onChange={(event) =>
                    updateTask(task._id, event.target.value)
                  }
                >
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                <button
                  type="button"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default App;