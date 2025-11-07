import React, { useState } from 'react';
import {NavLink, useLocation, useNavigate} from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import '../../styles/sidebare.css';
// ----------------import Icons From Icons React------------------>
import { RxDashboard } from "react-icons/rx";
import { RiUserSettingsLine } from "react-icons/ri";
import {FaChevronDown, FaTools, FaTags, FaToolbox, FaUsers} from "react-icons/fa";
import { FiLayers, FiMapPin, FiSettings, FiLogOut } from "react-icons/fi";
import { TfiBarChart } from "react-icons/tfi";
import { FaChevronLeft } from "react-icons/fa";
import InterventionIcon from '../../assets/Icons/Intervention.svg';
import InterventionActiveIcon from '../../assets/Icons/InterventionActive.svg';
import { TbReportMoney } from "react-icons/tb";
import { TbReport } from "react-icons/tb";
import { MdFormatListBulletedAdd } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import {toast} from "react-toastify";


function Sidebare() {
    const [isOpen, setIsOpen] = useState(false);
    const [isOpenMenu, setIsOpenMenu] = useState(false);
    const location = useLocation();
    const navigate =useNavigate();

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };
    const toggleMenu = () => {
        setIsOpenMenu(!isOpenMenu);
    };
    const isSubmenuActive =
        location.pathname.startsWith('/admin/PlusOptions/catégorie/') ||
        location.pathname.startsWith('/admin/PlusOptions/Gammes');
    const handleLogout = () => {
        // 🧹 clear localStorage / sessionStorage
        localStorage.removeItem("user_id");
        localStorage.removeItem("token"); // if you store it

        // ✅ optional: notify
        toast.success("Déconnecté avec succès");

        // 🔄 redirect to login
        navigate("/login");
    };
    return (
        <>
            {isOpen && <div className="overlay" onClick={toggleSidebar}></div>}

            <div className={`sidebare ${isOpen ? 'open' : ''}`}>
                <div className="sidebare_header">
                    <img src={logo} alt="LOGO" />
                    <div className="sidebare_toggle" onClick={toggleSidebar}>
                        <FaChevronLeft />
                    </div>
                </div>
                <div className="sidebare_content">
                    <ul className="sidebare_content_top">
                        <li>
                            <NavLink to="/admin/" end className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>
                                <span><RxDashboard /></span>
                                <span className="link-text">Dashboard</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/gestion_des_utilisateurs/main_gestion" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>
                                <span><FaUsers /></span>
                                <span className="link-text">Gestion des utilisateurs</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/equipements" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>
                                <span><FaTools /></span>
                                <span className="link-text">Equipements</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/interventions" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>
                                {({ isActive }) => (
                                    <>
                                        <span>
                                            <img
                                                src={isActive ? InterventionActiveIcon : InterventionIcon}
                                                alt="Intervention"
                                                className="icon"
                                            />
                                        </span>
                                        <span className="link-text">Interventions</span>
                                    </>
                                )}
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/intervenants" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>
                                <span><RiUserSettingsLine /></span>
                                <span className="link-text">Intervenants</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/admin/Rapports/ListeRapport" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>
                                <span><TbReport /></span>
                                <span className="link-text">Statistic</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/admin/PlusOptions/catégorie/"
                                className={({ isActive }) => isActive ? 'active' : ''}
                                end
                                onClick={() => setIsOpen(false)}
                            >
                                <span><FaTags /></span>
                                <span className="link-text">Catégories</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/admin/PlusOptions/emplacements/"
                                className={({ isActive }) => isActive ? 'active' : ''}
                                end
                                onClick={() => setIsOpen(false)}
                            >
                                <span><FaLocationDot /></span>
                                <span className="link-text">Emplacements</span>
                            </NavLink>
                        </li>


                    </ul>
                    <ul className="sidebare_content_bottom">
                        <li>
                            <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>
                                <span><FiLogOut /></span>
                                <span className="link-text" >Déconnexion</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>

            </div>
        </>
    );
}

export default Sidebare;
