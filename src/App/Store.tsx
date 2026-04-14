import { configureStore } from "@reduxjs/toolkit";
import workerReducer from "./Features/Worker/WorkerSlice"

export const store = configureStore({
    reducer: {
        worker: workerReducer
    }
})