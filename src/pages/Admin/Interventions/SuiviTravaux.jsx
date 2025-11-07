import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import { FaPlus, FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import Pagination from '../../../components/Pagination';
import useFiltragePagination from '../../../hookes/PaginationFiltrage';
import {Link, useLocation} from 'react-router-dom';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import axiosClent from "../../../Api/AxiosClent.js";
function SuiviTravaux() {
    const location = useLocation();
    const { intervention_id } = location.state || {};
    console.log("Intervention ID reçu :", intervention_id);

    const [formData, setFormData] = useState({
        intervention_id: intervention_id,
        dateSuivi: '',
        intervenant: '',
        tache: '',
        nbHeures: '',
        pourcentage: '',

    });

    const [suivis, setSuivis] = useState([]);
    const [afficheConfirme, setAfficheConfirme] = useState(false);

    const {
        currentPage,
        setCurrentPage,
        totalPages,
        lignesAffichees,
        maxRows
    } = useFiltragePagination(suivis, 4);


    const handleRetour = () => {
        window.history.back();
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleDeleteClick = () => {
        setAfficheConfirme(true);
    };
    const confirmDelete = () => {
        setAfficheConfirme(false);
    };
    const cancelDelete = () => {
        setAfficheConfirme(false);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axiosClent.post("/suivis", formData);

            // ✅ Mettre à jour la liste locale avec le nouveau suivi
            setSuivis((prev) => [...prev, response.data]);

            // ✅ Réinitialiser le formulaire
            setFormData({
                intervention_id: '',
                dateSuivi: '',
                intervenant: '',
                tache: '',
                nbHeures: '',
                pourcentage: '',
            });

            alert("Suivi enregistré avec succès !");
        } catch (error) {
            console.error("Erreur lors de l'enregistrement du suivi :", error);
            alert("Une erreur est survenue lors de l'enregistrement.");
        }
    };


    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClent.get('/suivis');
                console.log(response.data);
                setSuivis(response.data);
            } catch (error) {
                console.error('Erreur lors de la récupération des suivis:', error);
            }
        };

        fetchData();
    }, []);


    return (
        <>
            <Header />
            <div className="container">
                <div className="container_header">
                    <div className="container_header_right">
                        <h1 className="container_title">Suivi de travaux</h1>
                        <p className="container_subtitle">Affiche Suivi de travaux d’une intervention</p>
                        <span className="retour" onClick={handleRetour}>
                            <FaChevronLeft /> retour
                        </span>
                    </div>
                </div>


                <form className="form_suivi" autoComplete="off" onSubmit={handleSubmit}>
                    <table className="form_table">
                        <thead>
                            <tr>
                                <th>DATE SUIVI</th>
                                <th>INTERVENANT</th>
                                <th>TACHE</th>
                                <th>NB HEURES</th>
                                <th>POURCENTAGE %</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <input
                                        type="Date"
                                        name="dateSuivi"
                                        placeholder="JJ/MM/AAAA"
                                        value={formData.dateSuivi}
                                        onChange={handleChange}
                                        className="form_input"
                                    />
                                </td>
                                <td>
                                    <input
                                        type="text"
                                        name="intervenant"
                                        placeholder="INTERVENANT"
                                        value={formData.intervenant}
                                        onChange={handleChange}
                                        className="form_input"
                                    />
                                </td>
                                <td>
                                    <input
                                        type="text"
                                        name="tache"
                                        placeholder="TACHE"
                                        value={formData.tache}
                                        onChange={handleChange}
                                        className="form_input"
                                    />
                                </td>
                                <td>
                                    <input
                                        type="number"
                                        name="nbHeures"
                                        placeholder="NB HEURES"
                                        value={formData.nbHeures}
                                        onChange={handleChange}
                                        className="form_input"
                                    />
                                </td>
                                <td>
                                    <input
                                        type="number"
                                        name="pourcentage"
                                        placeholder="POURCENTAGE%"
                                        value={formData.pourcentage}
                                        onChange={handleChange}
                                        className="form_input"
                                    />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div className="form_buttons">
                        <button type="submit" className="btn_enregistrer">
                            Enregistrer un suivi
                        </button>
                    </div>
                </form>

                <ConfirmationDelete
                    affiche={afficheConfirme}
                    onCancel={cancelDelete}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

export default SuiviTravaux;
