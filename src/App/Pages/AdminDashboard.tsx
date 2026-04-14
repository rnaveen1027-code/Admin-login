import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedWorker } from '../Features/Worker/WorkerSlice'
import { logout } from "../Features/Worker/WorkerSlice"
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
    const dispatch = useDispatch()
    const navigate= useNavigate()
    const { workList, selectedWorker } = useSelector((state: any) => state.worker.workers)
   const data = workList.find(
  (w: any) => w.name.toLowerCase() === selectedWorker.toLowerCase()
);
    const handleLogout = () => {
        dispatch(logout())
        navigate("/")
    }
  return (
    <div>
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout}>Logout</button>
        <select 
        value={selectedWorker}
        onChange={(e) => dispatch(
            dispatch(setSelectedWorker(e.target.value))
        )}>
            {workList.map((w:any) => (
                <option key={w.name} value={w.name}>
                    {w.name}
            </option>
            ))}
            
        </select>
            {selectedWorker === "prasanna" && (
        <>
          <h3>Table View</h3>
          <table border={1} cellPadding={10}>
            <thead>
              <tr>
                <th>Tasks</th>
                <th>Completed</th>
                <th>Hours</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{data.tasks}</td>
                <td>{data.completed}</td>
                <td>{data.hours}</td>
              </tr>
            </tbody>
          </table>
        </>
      )}

      {selectedWorker === "naveen" && (
        <>
          <h3>Chart View</h3>

          <div style={{ display: "flex", gap: "20px" }}>
            <div>
              <p>Tasks</p>
              <div style={{
                width: "50px",
                height: `${data.tasks * 10}px`,
                background: "blue"
              }}></div>
            </div>

            <div>
              <p>Completed</p>
              <div style={{
                width: "50px",
                height: `${data.completed * 10}px`,
                background: "green"
              }}></div>
            </div>

            <div>
              <p>Hours</p>
              <div style={{
                width: "50px",
                height: `${data.hours * 10}px`,
                background: "orange"
              }}></div>
            </div>
          </div>
        </>
      )}

    </div>
  )
}

export default AdminDashboard