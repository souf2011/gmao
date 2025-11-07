import React, { useState, useRef, useEffect } from "react";
import { FaBell } from "react-icons/fa";
import axiosClent from "../api/axiosClent";
import { useNavigate } from "react-router-dom";

function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);
  const token = localStorage.getItem("authToken");
  const navigate = useNavigate();
  const role = localStorage.getItem("role")?.toUpperCase(); // ensure uppercase

  const fetchNotifications = async () => {
    try {
      const { data } = await axiosClent.get("/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications(data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const toggleDropdown = () => {
    if (role === "ADMIN") setIsOpen(!isOpen);
  };

  const handleConfirmUser = (userId) => {
    navigate(`/confirmeuser/${userId}`);
  };

  const markAsRead = async (id) => {
    try {
      await axiosClent.patch(
          `/notifications/${id}/read`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
      );

      setNotifications((prev) => prev.filter((n) => n.id !== id));
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const handleInterventionDetail = (interventionId) => {
    navigate(`/admin/interventions/detailintervention/${interventionId}`);
  };

  useEffect(() => {
    fetchNotifications();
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
        <span className="bell">
          <FaBell />
        </span>
          <span className="numbers">
          {role === "ADMIN" ? notifications.length : 0}
        </span>
        </div>

        {isOpen && role === "ADMIN" && (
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
                              onClick={async (e) => {
                                e.stopPropagation();
                                await markAsRead(n.id);
                                handleConfirmUser(n.related_id);
                              }}
                          >
                            Confirmer
                          </button>
                      )}

                      {n.type === "finished-intervention" && (
                          <button
                              className="detail-btn"
                              onClick={async (e) => {
                                e.stopPropagation();
                                await markAsRead(n.id);
                                handleInterventionDetail(n.intervention_id);
                              }}
                          >
                            Voir détail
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
