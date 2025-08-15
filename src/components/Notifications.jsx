import React, { useState, useRef, useEffect } from "react";
import { FaBell } from "react-icons/fa";
import axiosClent from "../api/axiosClent";
import {useNavigate} from "react-router-dom";

function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);
  const token = localStorage.getItem("authToken");
  const navigate=useNavigate();
  const fetchNotifications = async () => {
    try {
      const { data } = await axiosClent.get("/notifications", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setNotifications(data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleConfirmUser = async (user_Id) => {
  navigate(`/confirmeuser/${user_Id}`);
  };

  useEffect(() => {
    fetchNotifications()
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
      <div className="Notifications">
        <div className="icon" onClick={toggleDropdown}>
          <span className="bell"><FaBell /></span>
          <span className="numbers">{notifications.length}</span>
        </div>

        {isOpen && (
            <div ref={dropdownRef} className="notification-dropdown">
              <h3 className="dropdown-title">Notifications</h3>
              <ul className="notification-list">
                {notifications.map((n) => (
                    <li className="notification-item" key={n.id}>
                      <span className="notification-message">{n.message}</span>
                      <span className="notification-time">
                  {new Date(n.created_at).toLocaleString()}
                </span>
                      {n.type === "new-user" && (
                          <button
                              className="confirm-btn"
                              onClick={() => handleConfirmUser(n.related_id)}

                          >
                            Confirmer
                          </button>
                      )}
                    </li>
                ))}
              </ul>
            </div>
        )}
      </div>
  );
}

export default Notifications;
