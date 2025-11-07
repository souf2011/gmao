import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../../components/Header";
import { FaChevronLeft } from "react-icons/fa";
import axiosClent from "../../../Api/AxiosClent.js";
import { toast, ToastContainer } from "react-toastify";

function Historique_interventions() {
    const { id } = useParams();
    const [interventions, setInterventions] = useState([]);
    const [loading, setLoading] = useState(true);

    const Retour = () => {
        window.history.back();
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axiosClent.get(`/equipements/${id}/interventions`);
                setInterventions(res.data);
            } catch (err) {
                console.error("Erreur lors du chargement :", err);
                toast.error("Erreur lors du chargement de l'historique !");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    return (
        <>
            <Header />
            <div className="container">
                <div className="container_header">
                    <div className="container_header_right">
                        <h1 className="container_title">Historique des interventions</h1>
                        <p className="container_subtitle">
                            Liste des interventions effectuées sur l’équipement {id}
                        </p>
                        <span className="retour" onClick={Retour}>
              <FaChevronLeft /> retour
            </span>
                    </div>
                </div>

                <div className="container_content">
                    <table className="table">
                        <thead className="table-header">
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Demandeur</th>
                            <th>Priorité</th>
                            <th>Intervenant</th>
                            <th>Emplacement</th>
                            <th>État</th>
                        </tr>
                        </thead>
                        <tbody className="table-body">
                        {loading ? (
                            <tr>
                                <td colSpan={7}>Chargement des interventions...</td>
                            </tr>
                        ) : interventions.length > 0 ? (
                            interventions.map((i) => (
                                <tr key={i.id}>
                                    <td>
                                        {i.created_at
                                            ? new Date(i.created_at).toLocaleString("fr-FR", {
                                                weekday: "long",
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })
                                            : "Date invalide"}
                                    </td>
                                    <td>{i.description}</td>
                                    <td>{i.demandeur}</td>
                                    <td>{i.priorite}</td>
                                    <td>
                                        {i.intervenant?.first_name} {i.intervenant?.last_name}
                                    </td>
                                    <td>{i.emplacement?.nom_emplacement}</td>
                                    <td>
                      <span
                          className={`status ${
                              i.etat === "terminée"
                                  ? "disponible"
                                  : i.etat === "en_cours"
                                      ? "en_reparation"
                                      : "statut_inconnu"
                          }`}
                      >
                        {i.etat}
                      </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7}>Aucune intervention trouvée</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ToastContainer autoClose={1500} />
        </>
    );
}

export default Historique_interventions;
