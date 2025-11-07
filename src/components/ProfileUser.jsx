import React, { useState, useEffect } from 'react';
import userImage from '../assets/images/random-user.jpg';
import { GoChevronDown } from "react-icons/go";
import axiosClent from "../Api/AxiosClent.js";
import {toast} from "react-toastify";
import {Link, useNavigate} from "react-router-dom";



function ProfileUser() {

    const navigate=useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState({});
    const user_id=localStorage.getItem("user_id");
    const handleLogout = () => {
        // 🧹 clear localStorage / sessionStorage
        localStorage.removeItem("user_id");
        localStorage.removeItem("token"); // if you store it

        // ✅ optional: notify
        toast.success("Déconnecté avec succès");

        // 🔄 redirect to login
        navigate("/login");
    };


    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClent.get(`/users/${user_id}`);
                setUser(response.data);
            } catch (err) {
                console.error('Erreur lors de la requête :', err);
                toast.error("Erreur lors de la récupération des données !");
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.user-dropdown')) {
                setIsOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const imageUrl = userImage;


    return (
        <div className="user-dropdown">
            <div className="user-toggle" onClick={() => setIsOpen(!isOpen)}>
                <img
                    src={imageUrl}
                    alt="user profile"
                    className="user-avatar"
                />
                <div className="user-info">
                    <div className="user-details">
                        <span className="username">{user.first_name} {user.last_name} </span>
                        <span className="userrole">{user.role?.role || '...'}</span>
                        <span className="useremail">{user.email}</span>
                    </div>
                    <span className={`chevron ${isOpen ? 'rotate-180' : ''}`}>
                        <GoChevronDown />
                    </span>
                </div>
            </div>

            {isOpen && (
                <div className="dropdown-menu">
                    <ul>
                        <li className="dropdown-item">
                            <Link to={`/admin/gestion_des_utilisateurs/PlusDetailsUser/${user_id}`}>Mon Profil</Link>
                        </li>
                        <li className="dropdown-item" onClick={handleLogout}>Déconnexion</li>
                    </ul>
                </div>
            )}
        </div>
    );
}

export default ProfileUser;
