import { useState, useEffect } from "react";
import Login from "./components/Login";

const API = "http://localhost:7777";

function App() {
  const token = localStorage.getItem("token");

  // ✅ HOOKS FIRST (NO CONDITIONS ABOVE)
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if (!token) return; // ✅ safe

    fetch(API + "/tasks", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTasks(data);
        } else {
          setTasks([]);
        }
      });
  }, [token]);

  // ✅ CONDITION AFTER HOOKS
  if (!token) {
    return <Login />;
  }

  // ✅ REST OF YOUR CODE
  const addTask = () => {
    if (!text) return;

    fetch(API + "/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ text })
    })
      .then(res => res.json())
      .then(newTask => {
        setTasks([...tasks, newTask]);
        setText("");
      });
  };

  const deleteTask = (id) => {
    fetch(API + "/tasks/" + id, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token
      }
    }).then(() => {
      setTasks(tasks.filter(task => task._id !== id));
    });
  };

  const toggleTask = (id) => {
    fetch(API + "/tasks/" + id, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + token
      }
    }).then(() => {
      setTasks(tasks.map(task =>
        task._id === id
          ? { ...task, completed: !task.completed }
          : task
      ));
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      <button onClick={logout}>Logout</button>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            <span
              onClick={() => toggleTask(task._id)}
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px"
              }}
            >
              {task.text}
            </span>

            <button onClick={() => deleteTask(task._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;