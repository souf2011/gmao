import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import { toast, ToastContainer } from 'react-toastify';
import axiosClent from '../../../api/axiosClent';
import '../../../styles/Maintenance-preventive.css';
import {useNavigate} from "react-router-dom";

// helper for coloring remaining km
const getRemainingClass = (remaining) => {
    if (remaining <= 200) return "critical";   // 🔴 red
    if (remaining <= 1000) return "warning";   // 🔸 orange
    return "";
};

function AllEquipementsHistory() {
    const navigate= useNavigate()

    const [equipements, setEquipements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axiosClent.get('/equipements/maintenance-history');
                setEquipements(res.data);
            } catch (err) {
                console.error(err);
                toast.error("Erreur lors du chargement des équipements !");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const calculateRemaining = (equip, record) => {
        if (!equip) return 0;
        const lifespan = Number(record.lifespan);
        const currentKm = Number(equip.Compteur);
        const lastKm = Number(record.last_values);
        const remainingKm = lifespan - (currentKm - lastKm);
        return remainingKm > 0 ? remainingKm : 0;
    };

    return (
        <>
            <Header />
            <div className="container">
                <h1 className="container_title">Liste des Équipements</h1>
                <p className="container_subtitle">Compteurs et suivi des maintenances</p>
                <button
                    className="btn-update"
                    onClick={() => navigate('/admin/equipements/ListeEquipements')} // adjust route to your equipment list page
                >
                    Retour
                </button>
                {loading ? (
                    <p>Chargement...</p>
                ) : equipements.length > 0 ? (
                    <table className="table">
                        <thead className="table-header">
                        <tr>
                            <th>Nom</th>
                            <th>Catégorie</th>
                            <th>N° Série</th>
                            <th>Emplacement</th>
                            <th>Compteur (km)</th>
                            <th>Opérateur</th>
                            <th>Prochaine Vidange</th>
                            {/* maintenance types */}
                            {equipements[0]?.maintenance.map((m, i) => (
                                <th key={i}>{m.type}</th>
                            ))}
                            <th>Action</th>
                        </tr>
                        </thead>
                        <tbody className="table-body">
                        {equipements.map((equip, idx) => (
                            <tr key={idx}>
                                <td>{equip.Equipement}</td>
                                <td>{equip.Categorie}</td>
                                <td>{equip.N_Serie}</td>
                                <td>{equip.Emplacement}</td>
                                <td>{equip.Compteur}</td>
                                <td>{equip.Operateur}</td>
                                <td>{equip.Prochaine_Vidange}</td>
                                {equip.maintenance.map((m, i) => {
                                    const remaining = calculateRemaining(equip, m);
                                    return (
                                        <td
                                            key={i}
                                            className={getRemainingClass(remaining)}
                                        >
                                            {remaining} km restants
                                        </td>
                                    );
                                })}
                                <td>
                                    <button
                                        className="btn-update"
                                        onClick={() => navigate(`/admin/equipements/MaintenancePreventive/${equip.id}`)}
                                    >
                                        Modifier
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                ) : (
                    <p>Aucun équipement trouvé</p>
                )}
            </div>
            <ToastContainer autoClose={1500} />
        </>
    );
}

export default AllEquipementsHistory;
