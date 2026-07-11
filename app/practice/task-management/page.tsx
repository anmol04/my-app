"use client"

import { useState } from "react";
import { Task } from "./types";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";
import "./styles.scss"

const Page = () => {
    const [tasks, setTasks] = useState<Task[]>([]);

    const addTask = (title: string, note: string) => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            note,
            status: 'todo'
        }

        setTasks(prev => ([...prev, newTask]));
    };

    const moveTask = (id: string) => {
        setTasks(prev => 
            prev.map(task => {
                if (task.id !== id) return task;

                let newStatus = task.status;

                if (newStatus === 'todo') newStatus = 'inprogress';
                else if (newStatus === 'inprogress') newStatus = 'done';

                return {...task, status: newStatus};
            })
        );
    }

    const getTasks = (status: string) => tasks.filter(t => t.status === status);

    return <main className="container">
        <h1>Task Management</h1>

        <TaskForm onAdd={addTask} />

        <div className="board">
            <Column title="To Do" tasks={getTasks('todo')} onMove={moveTask}/>
            <Column title="In Progress" tasks={getTasks('inprogress')} onMove={moveTask}/>
            <Column title="Done" tasks={getTasks('done')} onMove={moveTask}/>
        </div>
    </main>
};

export default Page;