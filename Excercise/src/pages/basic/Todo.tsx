import { useState, type ChangeEvent, type FormEvent } from 'react';

interface Task {
    id: number;
    text: string;
}

export default function Todo() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, text: "Walk the dog" },
        { id: 2, text: "Water the plants" },
        { id: 3, text: "Wash the dishes" },
    ]);
    const [inputText, setInputText] = useState<string>("");
    const [editingId, setEditingId] = useState<number | null>(null);

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        setInputText(e.target.value);
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = inputText.trim();
        if (!trimmed) return;

        if (editingId !== null) {
            setTasks((prev) =>
                prev.map((task) =>
                    task.id === editingId ? { ...task, text: trimmed } : task
                )
            );
            setEditingId(null);
        } else {
            const newTask: Task = {
                id: Date.now(),
                text: trimmed,
            };
            setTasks((prev) => [...prev, newTask]);
        }

        setInputText("");
    }

    function handleDelete(id: number) {
        setTasks((prev) => prev.filter((task) => task.id !== id));
        if (editingId === id) {
            setEditingId(null);
            setInputText("");
        }
    }

    function handleEdit(task: Task) {
        setEditingId(task.id);
        setInputText(task.text);
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-200">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Todo List</h1>

            <form onSubmit={handleSubmit} className="mb-6">
                <label
                    htmlFor="task-input"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    {editingId !== null ? "Edit Task" : "Add Task"}
                </label>
                <div className="flex gap-2">
                    <input
                        id="task-input"
                        type="text"
                        value={inputText}
                        onChange={handleChange}
                        placeholder="Enter a task..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                        {editingId !== null ? "Update" : "Submit"}
                    </button>
                </div>
            </form>

            <ul className="space-y-2">
                {tasks.map((t) => (
                    <li
                        key={t.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                    >
                        <span className="text-gray-800">{t.text}</span>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => handleEdit(t)}
                                className="px-2.5 py-1 text-sm font-medium text-amber-700 bg-amber-100 rounded hover:bg-amber-200 transition-colors cursor-pointer"
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                onClick={() => handleDelete(t.id)}
                                className="px-2.5 py-1 text-sm font-medium text-red-700 bg-red-100 rounded hover:bg-red-200 transition-colors cursor-pointer"
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}