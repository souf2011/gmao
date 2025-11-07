import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import Pagination from '../../../components/Pagination';
import { FaPlus, FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link, useNavigate } from 'react-router-dom';
import axiosClent from '../../../api/axiosClent';
import useFiltragePagination from '../../../hookes/PaginationFiltrage';
import ExportButtons from '../../../components/ExportButtons';
import FilterTable from '../../../components/FilterTable';
import Switch from "react-switch";
import { MdFormatListBulleted } from "react-icons/md";

function ListeInterventions() {
    const [interventions, setInterventions] = useState([]);
    const [afficheConfirme, setAfficheConfirme] = useState(false);
    const [interventionToDelete, setInterventionToDelete] = useState(null);
    const currentUser = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    const Retour = () => window.history.back();

    // -------------------- Charger les interventions --------------------
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClent.get('/interventions');
                const allData = response.data;

                // Filtrer selon le rôle de l'utilisateur
                const filteredForUser = allData.filter(intervention => {
                    if (currentUser.role === 'Intervenant') {
                        return intervention.intervenant?.user_id === currentUser.user_id;
                    }
                    return true;
                });

                setInterventions(filteredForUser);
            } catch (err) {
                console.error('Erreur lors de la requête :', err);
            }
        };
        fetchData();
    }, [currentUser]);

    // -------------------- Supprimer intervention --------------------
    const handleDeleteClick = (intervention) => {
        setAfficheConfirme(true);
        setInterventionToDelete(intervention);
    };

    const confirmDelete = async () => {
        try {
            await axiosClent.delete(`/interventions/${interventionToDelete.id}`);
            setInterventions(prev => prev.filter(item => item.id !== interventionToDelete.id));
            setAfficheConfirme(false);
            alert("✅ Intervention supprimée avec succès !");
        } catch (error) {
            console.error('Erreur lors de la suppression :', error);
        }
    };

    const cancelDelete = () => setAfficheConfirme(false);

    // -------------------- Hook filtrage + pagination --------------------
    const {
        handleFilterChange,
        currentPage,
        setCurrentPage,
        totalPages,
        lignesAffichees,
        filteredData,
        maxRows
    } = useFiltragePagination(interventions, { search: "" }, 4);

    return (
        <>
            <Header />
            <div className="container_header_cat">
                <div className="container_header_right">
                    <h1 className="container_title">Liste des Interventions</h1>
                    <span className="retour" onClick={Retour}><FaChevronLeft /> retour</span>
                </div>
                <div className="container_header_left">
                    {currentUser?.role === "ADMIN" && (
                        <>
                            <Link to="/admin/interventions/demandeapprovisionnement" className="btn_link">
                                <span><MdFormatListBulleted /></span> D.A
                            </Link>
                            <Link to="/admin/interventions/DemandeIntervention" className="btn_link">
                                <span><FaPlus /></span> Demande d'Intervention
                            </Link>
                        </>
                    )}
                </div>
            </div>

            <div className="container_content-cat">
                <div className="exportFiltrage">
                    <FilterTable onFilterChange={handleFilterChange} />
                    <ExportButtons
                        data={filteredData}
                        fileName="Liste des interventions"
                        columns={["equipement.Equipement", "description", "etat", "intervenant.first_name","intervenant.last_name","emplacement.nom_emplacement"]}
                    />
                </div>

                <table className="table">
                    <thead className="table-header">
                    <tr>
                        <th>EQUIPEMENT</th>
                        <th>DESCRIPTION</th>
                        <th>DATE DE CREATION</th>
                        <th>RESPONSABLE</th>
                        <th>EMPLACEMENT</th>
                        <th>DEMANDEUR</th>
                        <th>PRIORITE</th>
                        <th>TYPE</th>
                        <th>ETAT</th>
                        <th>ACTIONS</th>
                    </tr>
                    </thead>
                    <tbody className="table-body">
                    {lignesAffichees && lignesAffichees.length > 0 ? (
                        lignesAffichees.map(elm => (
                            <tr key={elm.id}>
                                <td>{elm.equipement?.Equipement ?? "Non défini"}</td>
                                <td>{elm.description}</td>
                                <td>{elm.created_at ? new Date(elm.created_at).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-'}</td>
                                <td>{elm.intervenant ? `${elm.intervenant.first_name} ${elm.intervenant.last_name}` : "Non assigné"}</td>
                                <td>{elm.emplacement?.nom_emplacement ?? "Non défini"}</td>
                                <td>{elm.demandeur}</td>
                                <td>{elm.priorite}</td>
                                <td>{elm.type}</td>
                                <td>
                                    {currentUser.role === "Intervenant" && elm.intervenant?.user_id === currentUser.user_id ? (
                                        <Switch
                                            onChange={async checked => {
                                                try {
                                                    const newEtat = checked ? "terminé" : "en cours";
                                                    await axiosClent.put(`/interventions/${elm.id}`, { etat: newEtat });
                                                    setInterventions(prev =>
                                                        prev.map(intervention => intervention.id === elm.id ? { ...intervention, etat: newEtat } : intervention)
                                                    );
                                                    if (checked) {
                                                        navigate("confirme_intervention", { state: { id: elm.id } });
                                                    }
                                                } catch (err) {
                                                    console.error("Erreur lors de la mise à jour :", err);
                                                }
                                            }}
                                            checked={elm.etat === "terminé"}
                                            onColor="#4caf50"
                                            offColor="#ccc"
                                            uncheckedIcon={false}
                                            checkedIcon={false}
                                        />
                                    ) : (
                                        <span>{elm.etat}</span>
                                    )}
                                </td>
                                <td>
                                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                        <Link to={`/admin/interventions/ModifierIntervention/${elm.id}`}><FaPenToSquare /></Link>
                                        <button onClick={() => handleDeleteClick(elm)} style={{ border: "none", background: "none", cursor: "pointer" }}><FaRegTrashAlt /></button>
                                        <Link to={`/admin/interventions/detailintervention/${elm.id}`}><PiDotsThreeOutlineVerticalLight /></Link>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={10}>Aucune intervention trouvée</td>
                        </tr>
                    )}
                    </tbody>
                </table>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    paginate={setCurrentPage}
                    maxRows={maxRows}
                    totalItems={filteredData.length}
                />

                <ConfirmationDelete
                    affiche={afficheConfirme}
                    onCancel={cancelDelete}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

export default ListeInterventions;
