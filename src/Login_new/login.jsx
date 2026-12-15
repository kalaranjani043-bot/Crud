import axios from "axios"
import { useState } from "react"
// hiiiiiiii
export default function LoginPage(){

    const [form, setForm] = useState({
        username: "",
        password: ""
    })
    const handleChange = (e) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        try{
            const response = await axios.post("https://6b1a28319db001fe3a88f1ed.mockapi.io/login_new", form)

            console.log(response.data)

            alert("Login Successful")

            localStorage.setItem("response",JSON.stringify(response.data) )
        }
        catch (error){
            console.log(error)

            alert("Invalid Credentials")
        }
    }
    return(
        <>
        <h1>Login Page</h1>

        <form onSubmit={handleSubmit}>

            <input type="text" name="username" placeholder="Enter your name" value={form.username} onChange={handleChange} />

            <input type="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} />

            <button type="submit">Login</button>

        </form>
        </>
    )
}   



