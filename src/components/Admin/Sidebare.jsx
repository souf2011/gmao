import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import '../../styles/sidebare.css';
// ----------------import Icons From Icons React------------------>
import { RxDashboard } from "react-icons/rx";
import { RiUserSettingsLine } from "react-icons/ri";
import { FaTools } from "react-icons/fa";
import { FiLayers, FiMapPin, FiSettings, FiLogOut } from "react-icons/fi";
import { TfiBarChart } from "react-icons/tfi";
import { FaChevronLeft } from "react-icons/fa";
import InterventionIcon from '../../assets/Icons/Intervention.svg';
import InterventionActiveIcon from '../../assets/Icons/InterventionActive.svg';



function Sidebare() {
    return (
        <div className="sidebare">
            <div className="sidebare_header">
                <img src={logo} alt="LOGO" />
                <div className='sidebare_toggle'>  <FaChevronLeft />  </div>
            </div>
            <div className="sidebare_content">
                <ul className="sidebare_content_top">
                    <li><NavLink to="/admin/" end className={({ isActive }) => isActive ? 'active' : ''}><span><RxDashboard /></span> Dashboard</NavLink></li>
                    <li><NavLink to="/admin/equipements" className={({ isActive }) => isActive ? 'active' : ''}><span><FaTools /></span> Equipements</NavLink></li>
                    <li>
                        <NavLink
                            to="/admin/interventions"
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            {({ isActive }) => (
                                <>
                                    <span>
                                        <img
                                            src={isActive ? InterventionActiveIcon : InterventionIcon}
                                            alt="Intervention"
                                            className="icon"
                                        />
                                    </span>
                                    Interventions
                                </>
                            )}
                        </NavLink>
                    </li>
                    <li><NavLink to="/admin/intervenants" className={({ isActive }) => isActive ? 'active' : ''}><span><RiUserSettingsLine /></span>Intervenants</NavLink></li>
                    <li><NavLink to="/admin/stocks" className={({ isActive }) => isActive ? 'active' : ''}><span><FiLayers /></span>Stocks</NavLink></li>
                    <li><NavLink to="/admin/emplacements" className={({ isActive }) => isActive ? 'active' : ''}><span><FiMapPin /></span> Emplacements</NavLink></li>
                    <li><NavLink to="/admin/achats" className={({ isActive }) => isActive ? 'active' : ''}><span><TfiBarChart /></span>Achats</NavLink></li>
                    <li><NavLink to="/admin/settings" className={({ isActive }) => isActive ? 'active' : ''}><span><FiSettings /></span>Menu settings</NavLink></li>
                </ul>

                <ul className="sidebare_content_bottom">
                    <li><NavLink to="/deconnexion" className={({ isActive }) => isActive ? 'active' : ''}><span><FiLogOut /></span>Déconnexion</NavLink></li>
                </ul>
            </div>
        </div>
    );
}

export default Sidebare;
