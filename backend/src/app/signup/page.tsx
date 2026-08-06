"use client";

import {useState} from "react";

export default function Signup(){

const[name,setName]=useState("");

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

const signup=async()=>{

await fetch("http://localhost:5000/api/auth/signup",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email,
password
})

});

alert("Signup API Called");

}

return(

<div className="min-h-screen flex justify-center items-center bg-green-50">

<div className="bg-white p-8 rounded-xl shadow-lg w-96">

<h1 className="text-3xl font-bold mb-6 text-center">
Signup
</h1>

<input
className="border p-2 w-full mb-3"
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
className="border p-2 w-full mb-4"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={signup}
className="bg-green-600 text-white w-full p-2 rounded"
>

Signup

</button>

</div>

</div>

);

}
