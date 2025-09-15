import React, { useState, useEffect } from 'react'
import './App.css'

export default function TaskList() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  useEffect(() => {
    const mockData = [
      { id: 1, text: 'Buy groceries', done: false },
      { id: 2, text: 'Wash car', done: true }
    ]
    setTasks([...tasks, ...mockData])
  }, [newTask]) 

  const addTask = () => {
    if (newTask !== '') {
      tasks.push({ id: Date.now(), text: newTask, done: false })
      setTasks(tasks)
      setNewTask('')
    }
  }

  return (
    <div className='task-container'>
      <h2 className='task-title'>Tasks</h2>
      <div className='input-container'>
        <input
          className='task-input'
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder='Add task'
        />
        <button className='add-button' onClick={addTask}>
          Add
        </button>
      </div>

      <ul className='task-list'>
        {tasks.map(t => (
          <li key={t.id} className='task-item'>
            <input
              className='task-checkbox'
              type='checkbox'
              checked={t.done}
              onChange={() => {
                t.done = !t.done
                setTasks(tasks)
              }}
            />
            <span className='task-text'>{t.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
