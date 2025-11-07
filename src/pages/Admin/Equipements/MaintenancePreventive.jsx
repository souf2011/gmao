import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import { toast, ToastContainer } from 'react-toastify';
import axiosClent from '../../../api/axiosClent';
import '../../../styles/Maintenance-preventive.css';
import { useNavigate, useParams } from 'react-router-dom';

function MaintenancePreventive() {
    const { id } = useParams();
    const navigate = useNavigate();
    const equipmentId = id;

    const [equipment, setEquipment] = useState(null);
    const [maintenance, setMaintenance] = useState([]);
    const [lifespan, setLifespan] = useState({});
    const [operationInput, setOperationInput] = useState({});
    const [newCounter, setNewCounter] = useState(null);
    const [loading, setLoading] = useState(true);

    const getRemainingClass = (remaining) => {
        if (remaining <= 200) return "critical";
        if (remaining <= 1000) return "warning";
        return "";
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const equipRes = await axiosClent.get(`/equipements/${equipmentId}`);
                setEquipment(equipRes.data);
                setNewCounter(equipRes.data.Compteur);

                const maintenanceRes = await axiosClent.get(`/equipements/${equipmentId}/maintenance-history`);
                setMaintenance(maintenanceRes.data);

                const initialLifespan = {};
                const initialOperations = {};
                maintenanceRes.data.forEach(record => {
                    initialLifespan[record.type] = record.lifespan || 0;
                    initialOperations[record.id] = record.last_values || 0;
                });
                setLifespan(initialLifespan);
                setOperationInput(initialOperations);
            } catch (err) {
                console.error(err);
                toast.error("Erreur lors de la récupération des données !");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [equipmentId]);

    const calculateRemaining = (record) => {
        if (!equipment) return 0;
        const recordLifespan = lifespan[record.type] || record.lifespan;
        const currentKm = Number(equipment.Compteur);
        const lastKm = Number(record.last_values || 0);
        const remainingKm = recordLifespan - (currentKm - lastKm);
        return remainingKm > 0 ? remainingKm : 0;
    };

    const handleLifespanUpdate = async (maintenanceId, type) => {
        const lifespanValue = Number(lifespan[type]);
        if (isNaN(lifespanValue) || lifespanValue <= 0) return toast.error("Veuillez entrer un nombre valide !");

        try {
            const { data } = await axiosClent.put(`/maintenance/${maintenanceId}`, { lifespan: lifespanValue });
            toast.success(`${type} mis à jour !`);

            setMaintenance(prev =>
                prev.map(m => m.id === maintenanceId ? { ...m, lifespan: lifespanValue } : m)
            );
        } catch (err) {
            console.error(err);
            toast.error(`Erreur lors de la mise à jour de ${type}`);
        }
    };

    const handleOperation = async (id, type) => {
        const value = Number(operationInput[id]);
        if (isNaN(value) || value <= 0) return toast.error("Veuillez entrer un compteur valide !");

        try {
            const { data } = await axiosClent.put(`/maintenance/${id}/operation`, { last_values: value });
            toast.success(`${type} mis à jour !`);

            setMaintenance(prev => prev.map(m => m.id === id ? { ...m, last_values: value } : m));
            setEquipment(prev => ({ ...prev, status: data.status }));
            setOperationInput(prev => ({ ...prev, [id]: "" }));
        } catch (err) {
            console.error(err);
            toast.error("Erreur lors de l'opération !");
        }
    };

    const handleCounterUpdate = async () => {
        const counterValue = Number(newCounter);
        if (isNaN(counterValue) || counterValue < 0) return toast.error("Veuillez entrer un compteur valide !");

        try {
            const { data } = await axiosClent.put(`/maintenance/${equipmentId}/compteur`, { Compteur: counterValue });
            setEquipment(prev => ({ ...prev, Compteur: counterValue, status: data.status }));

            const maintenanceRes = await axiosClent.get(`/equipements/${equipmentId}/maintenance-history`);
            setMaintenance(maintenanceRes.data);

            toast.success("Compteur mis à jour !");
        } catch (err) {
            console.error(err);
            toast.error("Erreur lors de la mise à jour du compteur !");
        }
    };

    return (
        <>
            <Header />
            <div className="container">
                <div className="container_header">
                    <div className="container_header_right">
                        <h1 className="container_title">Maintenance Préventive</h1>
                        <button className="btn-retour" onClick={() => navigate(-1)}>Retour</button>
                        <p className="container_subtitle">Suivi des opérations préventives pour un équipement.</p>
                    </div>
                </div>

                <p>Entrer la durée de vie du composant si différente de la précédente</p>
                <div className="lifespan-form">
                    {maintenance.map((m) => (
                        <div key={m.id} className="lifespan-item">
                            <label>{m.type.charAt(0).toUpperCase() + m.type.slice(1)} (km) :
                                <input type="number"
                                       value={lifespan[m.type] || ''}
                                       onChange={(e) => setLifespan(prev => ({ ...prev, [m.type]: Number(e.target.value) }))}
                                />
                            </label>
                            <button
                                className="btn-update"
                                disabled={!lifespan[m.type] || lifespan[m.type] <= 0}
                                onClick={() => handleLifespanUpdate(m.id, m.type)}
                            >
                                Mettre à jour
                            </button>
                        </div>
                    ))}
                </div>

                <p>Entrer le compteur où vous avez effectué l'opération</p>
                <div className="lifespan-form" style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                    {maintenance.map((m) => (
                        <div key={m.id}>
                            <p>{m.type}</p>
                            <input type="number"
                                   placeholder="Compteur"
                                   value={operationInput[m.id] || ""}
                                   onChange={(e) => setOperationInput(prev => ({ ...prev, [m.id]: e.target.value }))}
                            />
                            <button className="btn-operation" onClick={() => handleOperation(m.id, m.type)}>Effectuer</button>
                        </div>
                    ))}
                    <button className="btn-equipements" onClick={() => navigate("/admin/equipements/AllEquipementsHistory")}>Voir tous les équipements</button>
                    <div className="counter-update">
                        <label>Actualiser Compteur (km) :
                            <input type="number" value={newCounter || ''} onChange={(e) => setNewCounter(Number(e.target.value))} />
                        </label>
                        <button className="btn-update" onClick={handleCounterUpdate}>Mettre à jour</button>
                    </div>
                </div>

                <div className="container_content">
                    {loading ? <p>Chargement...</p> :
                        equipment ? (
                            <table className="table">
                                <thead className="table-header">
                                <tr>
                                    <th>Nom de l'équipement</th>
                                    <th>Compteur (km)</th>
                                    {maintenance.map(m => <th key={m.id}>{m.type}</th>)}
                                    <th>Status</th>
                                </tr>
                                </thead>
                                <tbody className="table-body">
                                <tr>
                                    <td>{equipment.Equipement}</td>
                                    <td>{equipment.Compteur}</td>
                                    {maintenance.map(m => (
                                        <td key={m.id} className={getRemainingClass(calculateRemaining(m))}>
                                            {calculateRemaining(m)} km restants
                                        </td>
                                    ))}
                                    <td>{equipment.status}</td>
                                </tr>
                                </tbody>
                            </table>
                        ) : <p>Aucun équipement trouvé</p>
                    }
                </div>
            </div>
            <ToastContainer autoClose={1500} />
        </>
    );
}

export default MaintenancePreventive;
