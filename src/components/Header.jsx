import React from 'react'
import TimeAndDate from './TimeAndDate';
import Notifications from './Notifications';
import ProfileUser from './ProfileUser';
import '../styles/header.css';

function Header() {
    return (
        <div className="main_header">
            {/* --------component date and day------------ */}
            <div className="TimeAndDate">
                <TimeAndDate />
            </div>
            {/* ------------component Notifications---------- */}
            <div className="header_right ">
                <Notifications />
                {/* ------------user profile---------- */}
                <ProfileUser />
            </div>
        </div>
    )
}

export default Header
