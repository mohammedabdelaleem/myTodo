import React, { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import type { TaskList } from './types/Task';
import useTasks from './hooks/useTasks';

function App() {
  /* -------------------- THEME -------------------- */
  const themeKey = 'todo-theme';

  const [isDark, setIsDark] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme !== null) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  
  useEffect(() => {
    document.body.classList.toggle('dark', isDark);
    localStorage.setItem(themeKey, isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  /* -------------------- TASKS -------------------- */
  const {tasks, setTasks} = useTasks();
  const refTaskInput = useRef<HTMLInputElement>(null);
  const refTaskPiriorityNo = useRef<HTMLInputElement>(null);

  const tasksLength = useMemo(() => tasks.length, [tasks]);
const remainingTasks = useMemo(()=>tasks.filter((task)=>!task.IsCompleted).length, [tasks]);
  useEffect(()=> {
    refTaskInput.current?.focus()
  },[])



  /* -------------------- ADD TASK -------------------- */
  const handleAddTask = () => {
    const current = refTaskInput.current;
    if (!current) return;

    const text = current.value.trim();
    if (!text) {
      current.focus();
      return;
    }

    const rawPriority = refTaskPiriorityNo.current?.value;
    const parsed = rawPriority ? Number(rawPriority) : 1;
    const priorityNumber = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;

    setTasks((prev) => [
      ...prev,
      {
        Id: Date.now(),          // stable, no collision after deletes
        IsCompleted: false,
        PriorityNumber: priorityNumber,
        Text: text,
      },
    ]);

    // reset the form
    current.value = '';
    if (refTaskPiriorityNo.current) refTaskPiriorityNo.current.value = '';
    current.focus();

  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAddTask();
  };

  /* -------------------- Complete TASK -------------------- */
  const handleCompleteTask = (taskId: number) => 
    setTasks(prev => prev.map((task)=>task.Id === taskId ? {...task , IsCompleted: !task.IsCompleted} : task));
  

  /* -------------------- delete TASK -------------------- */
  const handleDeleteTask = (taskId: number) =>  
    setTasks((prev) => prev.filter((task) => task.Id !== taskId));



  /* -------------------- test TASKS -------------------- */
const currenTasks = ()=> console.log(tasks);
  /* -------------------- RENDER -------------------- */
  return (
    <div className="todo-card">
      {/* header */}
      <div className="todo-header">
        <h1 onClick={currenTasks}>
          <i className="fas fa-clipboard-list"></i> todo
        </h1>

        <div className="header-right">
          <div className="task-count">
            <i className="fas fa-layer-group"></i> {remainingTasks} / {tasksLength} tasks
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            aria-pressed={isDark}
          >
            <i
              className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </div>

      {/* list */}
      <div className="todo-list">
        {tasks.map((task) => (
          <div
            key={task.Id}
            className="todo-item"
            data-priority={(task.PriorityNumber % 3 ) + 1}
          >

 
            <div className={`priority-number $  {task.IsCompleted ? "user-select-none" : ""}`}>{task.PriorityNumber}</div>
            <div className="todo-text">{task.Text}</div>
            <button className="delete-btn" aria-label="delete task" onClick={()=>handleDeleteTask(task.Id)}>
              <i className="fas fa-trash-alt"></i>
            </button>
            <label className="todo-checkbox">
              <input
                type="checkbox"
                aria-label="mark task as complete"
                checked={task.IsCompleted}
               onChange={()=>handleCompleteTask(task.Id)}
               
              />
              <span className="checkmark">
                <i className="fas fa-check"></i>
              </span>
            </label>
          </div>
        ))}
      </div>

      {/* footer — add task */}
      <div className="todo-footer">
        <div className="note">
          <input
            ref={refTaskInput}
            onKeyDown={handleKeyDown}
            type="text"
            id="new-todo"
            placeholder="enter new task"
          />
        </div>

        <div className="pr-number">
          <input
            ref={refTaskPiriorityNo}
            type="number"
            id="pr-number"
            min={1}
            max={99}
            placeholder="1"
            aria-label="task priority number"
          />
        </div>

        <button
          type="button"
          className="fake-add"
          onClick={handleAddTask}
        >
          <i className="fas fa-plus-circle"></i> add task
        </button>
      </div>
    </div>
  );
}

export default App;