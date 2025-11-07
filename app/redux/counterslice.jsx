'use client'
import { createSlice } from "@reduxjs/toolkit"
const counterslice=createSlice({

name:'counter',  
initialState:{value:0},
// reducer for handle state 
reducers:{ 

    increment:(state)=>{
state.value+=1; 
console.log(state);

    },
    decrement:(state)=>{
state.value-=1;
    },
},


});

export const {increment,decrement}=counterslice.actions;
export default counterslice.reducer;