import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function About() {

    const navigate=useNavigate()

    const handleButton=()=>{
        navigate("/")

    }
  return (
    <>

    <h1>Aboubt</h1>

    <button onClick={handleButton}>home</button>    
    
    </>

  )
}
