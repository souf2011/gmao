import React, { useState, useEffect } from 'react';
import userImage from '../assets/images/user.png';
import { GoChevronDown } from "react-icons/go";
import axiosClent from "../Api/AxiosClent.js";
import {toast} from "react-toastify";

function ProfileUser() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClent.get('/user');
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

    const imageUrl = user.img
        ? `http://localhost:8000/storage/${user.img}`  // adjust if needed
        : userImage;  // fallback default avatar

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
                        <span className="username">{user.name || 'Utilisateur'}</span>
                        <span className="userrole">{user.role || 'Rôle'}</span>
                    </div>
                    <span className={`chevron ${isOpen ? 'rotate-180' : ''}`}>
                        <GoChevronDown />
                    </span>
                </div>
            </div>

            {isOpen && (
                <div className="dropdown-menu">
                    <ul>
                        <li className="dropdown-item">Mon Profil</li>
                        <li className="dropdown-item">Paramètres</li>
                        <li className="dropdown-item">Déconnexion</li>
                    </ul>
                </div>
            )}
        </div>
    );
}

export default ProfileUser;
