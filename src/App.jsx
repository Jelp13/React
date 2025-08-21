import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  const handleAddTask = () => {
    if (task.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTask('');
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div style={{ maxWidth: 400, margin: '20px auto', textAlign: 'center' }}>
      <h1>To Do List</h1>
      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Nueva tarea..."
        style={{ padding: '10px', width: '70%' }}
      />
      <button onClick={handleAddTask} style={{ padding: '10px' }}>
        Añadir
      </button>
      <ul style={{ listStyle: 'none', padding: 0, marginTop: 20 }}>
        {tasks.map(({ id, text, completed }) => (
          <li
            key={id}
            style={{
              textDecoration: completed ? 'line-through' : 'none',
              padding: '10px',
              borderBottom: '1px solid #ccc',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span onClick={() => toggleComplete(id)} style={{ cursor: 'pointer', flexGrow: 1, textAlign: 'left' }}>
              {text}
            </span>
            <button onClick={() => handleDelete(id)} style={{ marginLeft: 10 }}>
              Borrar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
