

import axios from "axios";
import { useEffect, useState } from "react"

export default function Crud() {

    const API = "https://6ac8c12efd7c536b1bd9c276.mockapi.io/students"
    

    const [users, setusers]= useState([]);
    const [name, setName] = useState("");
    const [editid, setEditId] = useState(null);

    // READ - get all users
    useEffect(() => {
        axios.get(API).then(response => setusers(response.data))
    }, []);

    // CREATE & UPDATE
    const save = async () => {
        if(editid) {
            // update
            await axios.put(`${API}/${editid}`, {name});
            setEditId(null);
        }
        else{
            // create
            await axios.post(API, {name})
        }
        setName("");
        const response = await axios.get(API);
        setusers(response.data);
    }

    // delete
    const remove = async (id) => {
        await axios.delete(`${API}/${id}`);
        const response = await axios.get(API);
        setusers(response.data)
    }

    return(
        <>
        
        <h1>Crud Operations - create, read, update, delete</h1>

        <input type="text" placeholder="Enter for CRUD Updates" value={name} onChange={(e) => setName(e.target.value)} />

        <button onClick={save}>{editid ? "update" : "Add"}</button>

        <ul>
            {users.map(userdetails => (
                <li key={userdetails.id}>

                    {userdetails.name}

                    <button onClick={() => {setName(userdetails.name); setEditId(userdetails.id) }}>
                        Edit
                    </button>

                    <button onClick={() => remove(userdetails.id)}>
                        Delete
                    </button>

                </li>
            ))}
        </ul>
        
        </>
    )
}