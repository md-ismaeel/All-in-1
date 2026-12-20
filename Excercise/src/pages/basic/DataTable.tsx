import { useState } from "react"
import { users } from "../../constant/user"

export default function DataTable() {
    const [message] = useState("Employe Details");
    const tableHeading = [
        { label: "ID", key: "id" },
        { label: "Name", key: "name" },
        { label: "Age", key: "age" },
        { label: "Occupation", key: "occupation" },
    ]
    return (
        <div className="">
            <h1 className="w-full">{message}</h1>
            <table>
                <thead>
                    <tr>
                        {tableHeading.map(({ label, key }) => <th key={key}>{label}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {users.map(({ id, name, age, occupation }) => (
                        <tr key={id}>
                            <td>{id}</td>
                            <td>{name}</td>
                            <td>{age}</td>
                            <td>{occupation}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
