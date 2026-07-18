import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar/AdminSidebar";
import api from "../services/api";

import "./Users.css";

function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {

        try {

            const response =
            await api.get("accounts/users/");

            setUsers(response.data);

        } catch (error) {
            console.log(error);
        }

    };

    const deleteUser = async (id) => {

        try {

            await api.delete(
                `accounts/users/delete/${id}/`
            );

            fetchUsers();

        } catch (error) {
            console.log(error);
        }

    };

    return (

        <div className="admin-layout">

            <AdminSidebar />

            <div className="admin-content">

                <h1>Users</h1>

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {
                            users.map(user => (

                                <tr key={user.id}>

                                    <td>{user.id}</td>

                                    <td>{user.username}</td>

                                    <td>{user.email}</td>

                                    <td>

                                        <button
                                        className="delete-btn"
                                        onClick={() =>
                                            deleteUser(user.id)
                                        }
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

        </div>

    );
}

export default Users;