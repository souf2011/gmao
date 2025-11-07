import { FaChevronLeft } from "react-icons/fa";
import Header from "../../../components/Header";
import { IoImageOutline } from "react-icons/io5";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axiosClent from "../../../Api/AxiosClent.js";




    function ModifierIntervention() {
        const {id} = useParams();
        const [formData, setFormData] = useState({
            equipement: "",
            descriptionPanne: "",
            emplacement: "",
            type: "",
            priorite: "",
            demandeur: "",
            etat: "",
        });

        const [equipements, setEquipements] = useState([]);
        const [intervenant, setIntervenant] = useState([]);
        const [emplacements, setEmplacements] = useState([]);
        // Optionally, store the whole intervention object
        const [Intervention, setIntervention] = useState(null);
        useEffect(() => {
            const fetchResponsables = async () => {
                try {
                    const response = await axiosClent.get('/users-intervenants');
                    // Vérifie si la réponse contient bien un tableau
                    const usersArray = response.data?.users ?? [];
                    setIntervenant(usersArray);
                } catch (err) {
                    console.error("Erreur chargement intervenants :", err);
                }
            };

            fetchResponsables();
        }, []);
        useEffect(() => {
            const fetchEquipements = async () => {
                try {
                    const response = await axiosClent.get("/equipements");
                    setEquipements(response.data);
                } catch (err) {
                    console.error("Erreur chargement équipements :", err);
                }
            };
            fetchEquipements();
        }, []);
        useEffect(() => {
            const fetchEquipements = async () => {
                try {
                    const response = await axiosClent.get("/emplacements");
                    setEmplacements(response.data);
                } catch (err) {
                    console.error("Erreur chargement équipements :", err);
                }
            };
            fetchEquipements();
        }, []);
        useEffect(() => {
            const fetchData = async () => {
                try {
                    const response = await axiosClent.get(`/interventions/${id}`);
                    const data = response.data;

                    setIntervention(data); // store full object if needed

                    setFormData({
                        equipement: data.equipement?.Equipement || "",
                        descriptionPanne: data.description || "",
                        emplacement: data.emplacement?.nom_emplacement || "",
                        type: data.type || "",
                        priorite: data.priorite || "",
                        demandeur: data.demandeur || "",
                        etat: data.etat || "",
                    });
                } catch (error) {
                    console.error("Erreur lors de la récupération des données:", error);
                }
            };

            fetchData();
        }, [id]);

        const handleChange = (e) => {
            const {name, value, files} = e.target;
            setFormData((prev) => ({
                ...prev,
                [name]: files ? files[0] : value,
            }));
        };

        const handleSubmit = async (e) => {
            e.preventDefault();

            try {
                console.log("Modification soumise avec les données suivantes :", formData);

                // call API to update intervention
                await axiosClent.put(`/interventions/${id}`, formData);

                alert("Intervention mise à jour avec succès ✅");
                // éventuellement rediriger
                // navigate("/admin/interventions");
            } catch (error) {
                console.error("Erreur lors de la mise à jour :", error);
                alert("Une erreur est survenue ❌");
            }
        };
        const Retour = () => {
            window.history.back();
        };

        return (
            <>
                <Header/>
                <div className="container">
                    <div className="container_header">
                        <div className="container_header_right">
                            <h1 className="container_title">Modifier une intervention</h1>
                            <p className="container_subtitle">
                                Modifiez les informations de l'intervention dans le système SGTM.
                            </p>
                            <span className="retour" onClick={Retour}>
                            <FaChevronLeft/> retour
                        </span>
                        </div>
                    </div>

                    <div className="container_content">
                        <div className="container_formulaire">
                            <form onSubmit={handleSubmit}>
                                <div className="form-grid">
                                    <div className="form-item">
                                        <label htmlFor="equipement">Equipement</label>
                                        <select
                                            id="equipement_id"
                                            name="equipement"
                                            value={formData.equipement}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Sélectionner l'équipement</option>
                                            {equipements.map((item) => (
                                                <option key={item.id} value={item.Equipement}>
                                                    {item.Equipement}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-item">
                                        <label htmlFor="descriptionPanne">Description Panne</label>
                                        <input
                                            type="text"
                                            id="descriptionPanne"
                                            name="descriptionPanne"
                                            placeholder="Modifier la Description Panne"
                                            value={formData.descriptionPanne}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-item">
                                        <label htmlFor="emplacement">Emplacement</label>
                                        <select
                                            id="emplacement"
                                            name="emplacement"
                                            value={formData.emplacement}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Sélectionner l'équipement</option>
                                            {emplacements.map((item) => (
                                                <option key={item.id} value={item.nom_emplacement}>
                                                    {item.nom_emplacement}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-item">
                                        <label htmlFor="type">Type</label>
                                        <select
                                            id="type"
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option> type1 </option>
                                            <option> type2 </option>
                                        </select>
                                    </div>

                                    <div className="form-item">
                                        <label htmlFor="priorite">Priorité</label>
                                        <select
                                            id="priorite"
                                            name="priorite"
                                            value={formData.priorite}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option>haute</option>
                                            <option>moyenne </option>
                                            <option>basse</option>
                                        </select>
                                    </div>

                                    <div className="form-item">
                                        <label htmlFor="demandeur">Demandeur</label>
                                        <select
                                            id="demandeur"
                                            name="demandeur"
                                            value={formData.demandeur}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Sélectionner l'intervenant</option>
                                            {intervenant.map((item) => (
                                                <option key={item.user_id} value={item.user_id}>
                                                    {item.first_name} {item.last_name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>


                                    <div className="form-item">
                                        <label htmlFor="etat">Etat</label>
                                        <select
                                            id="etat"
                                            name="etat"
                                            value={formData.etat}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Sélectionner l'Etat</option>
                                            <option value="en_cours">en cours</option>
                                            <option value="termine">Terminé</option>
                                        </select>
                                    </div>


                                </div>

                                <div className="form-button">
                                    <button type="submit" className="btn_submit">
                                        Enregistrer les modifications
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </>
        );
    }
export default ModifierIntervention;
