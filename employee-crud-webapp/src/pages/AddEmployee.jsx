import React from 'react';
import Swal from 'sweetalert2';

export default function AddEmployee() {

    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [role, setRole] = React.useState("");
    const [department, setDepartment] = React.useState("");
    const [salary, setSalary] = React.useState("");

    function handleSubmit() {
        fetch('http://localhost:4000/employees', {
            method: 'POST',
            headers: {
                'Content-Type':'application/json'
            },
            body:JSON.stringify({ 
                name:name, 
                email:email, 
                role:role, 
                department:department, 
                salary:salary
            })
        })
        .then((response) => response.json())
        .then((data)=>{
            console.log(data);
            setName("");
            setEmail("");
            setRole("");
            setDepartment("");
            setSalary("");

            Swal.fire({
                title: "Employee Added Successfully",
                icon: "success",
                draggable: true
            });

            setTimeout(()=>{
                window.location.href = "/";
            },2000);
        })
        .catch((error)=>{
            console.log(error);
            Swal.fire({
                title: "Failed to Add Employee",
                icon: "error",
                draggable: true
            });
        })
    }

    

    return (
        <>

            <h1> Add Employee </h1>

            Enter Name :- <input type="text" placeholder="Enter Name" value={name} onChange={(e)=>{setName(e.target.value)}}/><br /><br />

            Enter Email :- <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/><br /><br />

            Enter Role :- <input type="text" placeholder="Enter Role" value={role} onChange={(e)=>{setRole(e.target.value)}}/><br /><br />

            Enter Department :- <input type="text" placeholder="Enter Department" value={department} onChange={(e)=>{setDepartment(e.target.value)}}/><br /><br />

            Enter Salary :- <input type="number" placeholder="Enter Salary" value={salary} onChange={(e)=>{setSalary(e.target.value)}}/><br /><br />

            <button onClick={handleSubmit}> Add Employee </button>

        </>
    );
}