'use client'
import { configureStore } from "@reduxjs/toolkit"
import counterreducer from './counterslice'
export const store =configureStore({


reducer:{
    counter:counterreducer,
}

})