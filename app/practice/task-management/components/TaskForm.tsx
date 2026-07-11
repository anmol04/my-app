import { FormEvent, useState } from "react";

interface Props {
    onAdd: (title: string, note: string) => void;
}

const TaskForm: React.FC<Props> = ({onAdd}) => {
    const [title, setTitle] = useState('');
    const [note, setNote] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!title.trim()) return;

        onAdd(title, note);
        setTitle('');
        setNote('');
    }

    return <form className="form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Note" value={note} onChange={(e) => setNote(e.target.value)} />
        <button type="submit">Add Task</button>
    </form>
};

export default TaskForm;