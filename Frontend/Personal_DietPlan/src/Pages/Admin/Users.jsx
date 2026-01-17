import React from "react";
import "../../Styles/Users.css";

const Users = () => {
    const users = [
        { id: 1, name: "Ram", email: "ram@gmail.com", role: "User" },
        { id: 2, name: "Sita", email: "sita@gmail.com", role: "Admin" },
    ];

    return (
        <div className="admin-page">
            <h2>👥 Users Management</h2>

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Users;
