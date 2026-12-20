import { useState, type ChangeEvent, type FormEvent } from "react"

interface Task {
    id: number,
    text: string
}

export default function T() {
    const [] = useState<string>("")
    const [editingId, setEditingId] = useState<null | number>(null)
    const [inputVal, setInputVal] = useState<string>("")
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, text: "a" },
        { id: 2, text: "b" },
        { id: 3, text: "c" }
    ])

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimed = inputVal.trim()
        if (!trimed) return

        if (editingId === null) {
            const newTask = { id: Date.now(), text: inputVal }
            setTasks((prev) => [...prev, newTask])
        } else {
            setTasks((prev) => prev.map((task) => task.id === editingId ? { ...task, text: trimed } : task))
            setEditingId(null)
        }
        setInputVal("")
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        const { value } = e.target;
        setInputVal(value)
    }

    const handleEdit = (task: Task) => {
        setEditingId(task.id)
        setInputVal(task.text)
    }

    const handleDelete = (id: number) => {
        setTasks((prev) => prev.filter((f) => f.id !== id))
        if (editingId === id) {
            setEditingId(null)
            setInputVal("")
        }
    }

    return (
        <>
            <div className="">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Todo List</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="label"></label>
                    <input
                        type="text"
                        name="text"
                        value={inputVal}
                        onChange={handleChange}
                        placeholder="Enter Task"
                    />
                    <button type="submit">
                        {editingId === null ? "Add" : "Update"}
                    </button>
                </form>

                <ul className="space-y-2">
                    {
                        tasks.map((pre) => {
                            return (
                                <li key={pre.id} className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                                    <span className="w-1/2">{pre.text}</span>
                                    <div className="h-1/2">
                                        <button onClick={() => handleEdit(pre)}>Edit</button>
                                        <button onClick={() => handleDelete(pre.id)}>Delete</button>
                                    </div>
                                </li>
                            )
                        })
                    }
                </ul>
            </div>
        </>
    )
}
