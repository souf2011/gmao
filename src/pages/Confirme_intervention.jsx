import { FaChevronLeft } from "react-icons/fa";
import Header from "../components/Header";
import {data, useLocation, useNavigate} from "react-router-dom";
import { useState, useEffect } from "react";
import axiosClent from '../api/axiosClent';

function Confirme_intervention() {
    const location = useLocation();
    const navigate = useNavigate();
    const interventionId = location.state?.id;

    const [formData, setFormData] = useState({
        heures: "",
        materiel: "",
        remarques: ""
    });

    const [intervention, setIntervention] = useState(null);

    useEffect(() => {
        const fetchIntervention = async () => {
            try {
                const response = await axiosClent.get(`/interventions/${interventionId}`);
                setIntervention(response.data);
            } catch (err) {
                console.error("Erreur chargement intervention :", err);
            }
        };
        if (interventionId) fetchIntervention();
    }, [interventionId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosClent.put(`/interventions/${interventionId}`, {
                etat: "terminé",

            });
            await axiosClent.post(`/interventions/${interventionId}/details`,
            {
                    heures: formData.heures,
                    materie:formData.materiel,
                    remarques:formData.remarques,


            });
            alert("Intervention confirmée avec succès !");
            navigate("/admin/interventions");
        } catch (err) {
            console.error("Erreur lors de la confirmation :", err);
        }
    };

    const Retour = () => window.history.back();

    if (!intervention) return <p>Chargement...</p>;

    return (
        <>
            <Header />
            <div className="container">
                <div className="container_header">
                    <div className="container_header_right">
                        <h1 className="container_title">Confirmation d'Intervention</h1>
                        <p className="container_subtitle">
                            Complétez le formulaire pour confirmer l'intervention terminée.
                        </p>
                        <span className="retour" onClick={Retour}>
                            <FaChevronLeft /> retour
                        </span>
                    </div>
                </div>

                <div className="container_content">
                    <div className="container_formulaire">
                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">

                                <div className="form-item">
                                    <label>Équipement</label>
                                    <input type="text" value={intervention.equipement?.Equipement || "Non défini"} disabled />
                                </div>

                                <div className="form-item">
                                    <label>Nombre d'heures nécessaires</label>
                                    <input
                                        type="number"
                                        name="heures"
                                        value={formData.heures}
                                        onChange={handleChange}
                                        placeholder="Ex: 3"
                                        required
                                    />
                                </div>

                                <div className="form-item">
                                    <label>Matériel utilisé</label>
                                    <input
                                        type="text"
                                        name="materiel"
                                        value={formData.materiel}
                                        onChange={handleChange}
                                        placeholder="Ex: Marteau, clé à molette..."
                                    />
                                </div>

                                <div className="form-item">
                                    <label>Remarques</label>
                                    <textarea
                                        name="remarques"
                                        value={formData.remarques}
                                        onChange={handleChange}
                                        placeholder="Ex: Difficultés rencontrées, recommandations..."
                                        rows={3}
                                    />
                                </div>

                            </div>

                            <div className="form-button">
                                <button type="submit" className="btn_submit">
                                    Confirmer Intervention
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Confirme_intervention;
