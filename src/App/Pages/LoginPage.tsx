import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginError, loginRequest, loginSuccess } from '../Features/Worker/WorkerSlice'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
    const [ username, setUsername ] = useState('')
    const [ password,  setPassword ] = useState('')

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {loading , error} = useSelector((state:any) => state.worker.workers)

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(loginRequest())

        setTimeout(() =>{
            if(username === "admin" && password === "1234") {
                dispatch(loginSuccess())
                navigate("/admin-dashboard")
            }else {
                dispatch(loginError("Only Admin can login"))
            }
        }, 1500)
    }

  return (
    <div>
        <h2>Admin Login</h2>

        <form onSubmit={handleSubmit}>
            <input  type='text'
            placeholder='Username'
            onChange={(e) => setUsername(e.target.value)}
            />
            <br></br>
            <input 
            type='password'
            placeholder='password'
            onChange={(e) => setPassword(e.target.value)}
            />

             <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
                </button>

            {error && <p style={{color:"red"}}>{error}</p> }
        </form>
    </div>
  )
}

export default LoginPage