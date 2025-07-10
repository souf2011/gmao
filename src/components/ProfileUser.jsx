import React, { useState } from 'react'
import userImage from '../assets/images/user.png';
import { GoChevronDown } from "react-icons/go";
import { Link } from 'react-router-dom';

function ProfileUser() {
    const [isOpen, setIsOpen] = useState(false);

    const [user, setUser] = useState({});
    









    document.addEventListener('click', (e) => {
        const target = e.target.closest('.user-dropdown');
        if (!target) {
            setIsOpen(false);
        }
    }
    );

    return (
        <div className="user-dropdown">
            <div
                className="user-toggle"
                onClick={() => setIsOpen(!isOpen)}
            >
                <img
                    src={userImage}
                    alt="user profile"
                    className="user-avatar"
                />
                <div className="user-info">
                    <div className="user-details">
                        <span className="username">elhoucine ait douch</span>
                        <span className="userrole">Prodcut manager</span>
                    </div>

                    <span className={`chevron ${isOpen ? 'rotate-180' : ''}`}>
                        <GoChevronDown />
                    </span>
                </div>
            </div>

            {isOpen && (
                <div className="dropdown-menu">
                    <ul>
                        <li className="dropdown-item"><span> </span>Mon Profile</li>
                        <li className="dropdown-item"><span> </span>Paramètres</li>
                        <li className="dropdown-item"><span> </span>Déconnexion</li>
                    </ul>
                    
                </div>
            )
            }
        </div >
    )
}

export default ProfileUser
