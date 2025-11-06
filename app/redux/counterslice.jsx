'use client'
import { createSlice } from "@reduxjs/toolkit"
const counterslice=createSlice({

name:'counter',  // unique name for this piece of state counter
initialState:{value:0}, // starting value for our state
// reducer for handle state 
reducers:{ 

    increment:(state)=>{
state.value+=1; // safe update it does not mutate the real state directly 
console.log(state);

    },
    decrement:(state)=>{
state.value-=1;
    },
},


});

export const {increment,decrement}=counterslice.actions;
export default counterslice.reducer;