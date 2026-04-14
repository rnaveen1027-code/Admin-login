import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    workers : {
    isAuthenticated : false,
    user: null,
    loading : false,
    error: null,
    
    workList: [
        {
            name: "prasanna",
            tasks: 10,
            completed: 8,
            hours: 7
        },
        {
            name: "naveen",
            tasks: 10,
            completed: 6,
            hours: 5
        }
         
    ],
    selectedWorker: "prasanna"
  },
}

const workerSlice = createSlice({
    name : "worker",
    initialState,
    reducers: {
        loginRequest (state) {
            state.workers.loading = true,
            state.workers.error = null
        },
        loginSuccess (state ) {
            state.workers.loading = false,
            state.workers.isAuthenticated = true,
            state.workers.user = {name : "admin"}
        },
        loginError (state, action) {
            state.workers.loading = false,
            state.workers.error = action.payload
        },
        logout (state) {
            state.workers.isAuthenticated = false,
            state.workers.user = null
        },
        setSelectedWorker(state, action) {
            state.workers.selectedWorker = action.payload
        }
    },
})

export const { loginSuccess, loginRequest, loginError, logout,setSelectedWorker  } = workerSlice.actions
export default workerSlice.reducer