import { useEffect, useState } from "react";

function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setUsers(data));
    }, []);

    return (
        <div>
            <h2>Users List</h2>
            <ul>
                {users.map((user) => (user.id <= 5 ? <p key={user.id}>{user.name}</p> : null))}
            </ul>
        </div>
    );
}

export default Users;
//here we didn't used and dependency.