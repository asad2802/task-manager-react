import React, { useState } from "react";

function TaskItem({ task, deleteTask, toggleComplete, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  return (
    <li className={`task ${task.completed ? "done" : ""}`}>
      {isEditing ? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button
            onClick={() => {
              editTask(task.id, newText);
              setIsEditing(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span onClick={() => toggleComplete(task.id)}>
            {task.text}
          </span>
          <div>
            <button onClick={() => setIsEditing(true)}>✏️</button>
            <button onClick={() => deleteTask(task.id)}>❌</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;