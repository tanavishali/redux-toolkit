"use client";
// useSelector → used to read data from the store.
// useDispatch → used to send actions (like increment or decrement)
import { useSelector, useDispatch } from "react-redux";


import { increment, decrement } from "../app/redux/counterslice";
import { Button  } from "@mui/material";
import { useRouter } from "next/navigation";

export default function HomePage(){
const router=useRouter();
const count=useSelector((state)=>state.counter.value);

const dispatch=useDispatch();
console.log('counter value',count);
// console.log('dispatch',dispatch);
// console.log(increment,decrement);


  return(

<>
      <h1>Counter: {count}</h1>
<Button onClick={()=>dispatch(increment())}>incriment</Button>
<Button onClick={()=>dispatch(decrement())}>decrement</Button>
<Button onClick={()=>{router.push("/components")}}>click</Button>

</>

  )
}