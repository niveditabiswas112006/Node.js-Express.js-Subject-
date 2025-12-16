import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Employee() {

    const [employees, setEmployees] = useState([]);

    function loadData(){
        fetch('http://localhost:4000/employees', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                setEmployees(data);
            })
    }

    useEffect(() => {
        loadData();
    },[]);

    const handleDelete = (id) => {
        fetch('http://localhost:4000/employees/' + id, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                window.location.reload();
            })
            .catch((error) => {
                console.log(error);
            });
    };

    return (
        <>
            <h1> Employee </h1>

            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>EDIT</th>
                        <th>DELETE</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee._id}>
                            <td>{employee._id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.role}</td>
                            <td>{employee.department}</td>
                            <td>{employee.salary}</td>
                            <td><Link to ={'/edit-employee/'+employee._id}>EDIT</Link></td>
                            <td><button onClick={() => {handleDelete(employee._id)}}>DELETE</button></td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </>
    );
}