import React from 'react'
import AdminSidebare from '../components/Admin/Sidebare';
import { Outlet, NavLink } from 'react-router-dom';
import '../styles/admin.css';


function AdminLayout() {
    return (
        <div className="Layout">
            <AdminSidebare />
            <main className="main_content">
                <Outlet />
            </main>

        </div>
    )
}

export default AdminLayout
