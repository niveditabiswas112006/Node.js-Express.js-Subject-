import React, { useState,useEffect } from 'react';

export default function Employee() {

    const  [ employees, setEmployees ] = React.useState([]);

    useEffect( ()=>{
        fetch('http://localhost:4000/employees',{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then((response)=> response.json())
        .then((data)=>{
            console.log(data);
            // setEmployees(data);
        })
    },[]);


    return (
        <>
        <h1> Employee </h1>
        </>
    )
}