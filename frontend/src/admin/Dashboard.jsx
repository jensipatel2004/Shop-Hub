import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar/AdminSidebar";
import api from "../services/api";

import "./Dashboard.css";

function Dashboard() {

    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {

        try {

            const [
                usersResponse,
                productsResponse,
                ordersResponse,
                categoriesResponse
            ] = await Promise.all([
                api.get("accounts/users/"),
                api.get("products/"),
                api.get("orders/"),
                api.get("products/categories/")
            ]);

            setUsers(usersResponse.data);
            setProducts(productsResponse.data);
            setOrders(ordersResponse.data);
            setCategories(categoriesResponse.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="admin-layout">

            <AdminSidebar />

            <div className="admin-content">

                <h1>Dashboard</h1>

                <div className="dashboard-cards">

                    <div className="dashboard-card">
                        <h2>Total Users</h2>
                        <h1>{users.length}</h1>
                    </div>

                    <div className="dashboard-card">
                        <h2>Total Products</h2>
                        <h1>{products.length}</h1>
                    </div>

                    <div className="dashboard-card">
                        <h2>Total Orders</h2>
                        <h1>{orders.length}</h1>
                    </div>

                    <div className="dashboard-card">
                        <h2>Total Categories</h2>
                        <h1>{categories.length}</h1>
                    </div>

                </div>

            </div>

        </div>

    );
}

export default Dashboard;