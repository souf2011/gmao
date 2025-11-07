import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import { TfiBarChart } from "react-icons/tfi";
import axiosClent from "../../Api/AxiosClent.js";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const token = localStorage.getItem("authToken");
  const [EquipStats,setEquipStats]=useState(null);
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axiosClent.get("/dashboard/dashboardStats", {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log(response.data);
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      }
    };

    fetchStats();
  }, [token]);
    useEffect(() => {
        const fetchEquipStats = async () => {
            try {
                const response = await axiosClent.get("/dashboard/equipementState", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setEquipStats(response.data.equipementStats);
            } catch (error) {
                console.error("Error fetching equipment stats:", error);
            }
        };

        fetchEquipStats();
    }, [token]);


  const getStatusBadge = (etat, priorite) => {
    if (priorite === "haute") {
      return (
          <span style={{
            display: "inline-block",
            padding: "2px 6px",
            borderRadius: "9999px",
            backgroundColor: "#FEE2E2", // light red
            color: "#B91C1C",           // dark red
            fontSize: "12px",
            fontWeight: "600"
          }}>
        Urgent
      </span>
      );
    }

    switch (etat) {
      case "terminé":
        return (
            <span style={{
              display: "inline-block",
              padding: "2px 6px",
              borderRadius: "9999px",
              backgroundColor: "#DCFCE7", // light green
              color: "#15803D",           // dark green
              fontSize: "12px",
              fontWeight: "600"
            }}>
          Terminé
        </span>
        );
      case "en cours":
        return (
            <span style={{
              display: "inline-block",
              padding: "2px 6px",
              borderRadius: "9999px",
              backgroundColor: "#FEF3C7", // light yellow
              color: "#B45309",           // dark yellow
              fontSize: "12px",
              fontWeight: "600"
            }}>
          En cours
        </span>
        );
      default:
        return (
            <span style={{
              display: "inline-block",
              padding: "2px 6px",
              borderRadius: "9999px",
              backgroundColor: "#F3F4F6", // light gray
              color: "#374151",           // dark gray
              fontSize: "12px",
              fontWeight: "600"
            }}>
          {etat}
        </span>
        );
    }
  };

  return (
      <>
        <Header />
        <div className="container">
          <div className="container_header">
            <div className="container_header_right">
              <h1 className="container_title">Dashboard</h1>
              <p className="container_subtitle">
                Bienvenue sur votre tableau de bord
              </p>
            </div>
            <div className="container_header_left">
              <div className="select_filter">
                <select>
                  <option>Aujourd'hui</option>
                  <option>Hier</option>
                  <option>Les 7 derniers jours</option>
                  <option>Les 30 derniers jours</option>
                  <option>Ce mois-ci</option>
                  <option>Le mois dernier</option>
                </select>
              </div>
            </div>
          </div>

          <div className="container_content">
              <div className="cards">
                  {/* Interventions */}
                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Total Interventions</h2>
                      </div>
                      <p className="card_value">
                          {stats ? stats.interventions_total : "…"} Interventions
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Interventions Réalisées</h2>
                      </div>
                      <p className="card_value">
                          {stats ? stats.interventions_termine : "…"} Interventions
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Interventions en cours</h2>
                      </div>
                      <p className="card_value">
                          {stats ? stats.interventions_en_cours : "…"} Interventions
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Temps moyen de résolution</h2>
                      </div>
                      <p className="card_value">
                          {stats && stats.average_resolution_time !== null
                              ? `${stats.average_resolution_time} heures`
                              : "…"}
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Urgent Interventions</h2>
                      </div>
                      <p className="card_value">
                          {stats ? stats.urgent_interventions : "…"} Urgentes
                      </p>
                  </div>

                  {/* ✅ Equipements */}
                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Équipements disponibles</h2>
                      </div>
                      <p className="card_value">
                          {EquipStats ? EquipStats.disponible : "…"} Disponibles
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Équipements en service</h2>
                      </div>
                      <p className="card_value">
                          {EquipStats ? EquipStats.enService : "…"} En service
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Équipements en stock</h2>
                      </div>
                      <p className="card_value">
                          {EquipStats ? EquipStats.enStock : "…"} En stock
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Équipements en attente</h2>
                      </div>
                      <p className="card_value">
                          {EquipStats ? EquipStats.enAttente : "…"} En attente
                      </p>
                  </div>

                  <div className="card">
                      <div className="card_header">
                          <span className="card_icon"><TfiBarChart /></span>
                          <h2 className="card_title">Besoin de maintenance</h2>
                      </div>
                      <p className="card_value">
                          {EquipStats ? EquipStats.besoinMaintenance : "…"} À réparer
                      </p>
                  </div>
              </div>

            {/* === TABLE (Graph removed) === */}
            <div className="table_chart">
              <div className="table_dashboard">
                <div className="table_header">
                  <h2 className="table_title">Dernières interventions</h2>
                  <div className="table_actions">
                    <button className="btn btn-primary">Voir tout</button>
                  </div>
                </div>
                <div className="table_content">
                  <table className="table_dashboard_content">
                    <thead className="table_dashboard_header">
                    <tr>
                      <th>Date</th>
                      <th>Technicien</th>
                      <th>Statut</th>

                    </tr>
                    </thead>
                    <tbody className="table_dashboard_body">
                    {stats && stats.last_interventions
                        ? stats.last_interventions.map((interv) => (
                            <tr key={interv.id}>
                              <td className="p-2">
                                {interv.date
                                    ? new Date(interv.date).toLocaleDateString()
                                    : "NA"}
                              </td>
                              <td className="p-2">{interv.technicien}</td>
                              <td className="p-2">
                              <div className="flex justify-start">
                                {getStatusBadge(interv.etat, interv.priorite)}
                              </div>
                            </td>
                            </tr>
                        ))
                        : (
                            <tr>
                              <td colSpan="4">Chargement...</td>
                            </tr>
                        )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
  );
}

export default Dashboard;
