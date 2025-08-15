import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import { FaPlus, FaRegTrashAlt } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link } from 'react-router-dom';
import Pagination from '../../../components/Pagination';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import FilterTable from '../../../components/FilterTable';
import useFiltragePagination from '../../../hookes/PaginationFiltrage';
import ExportButtons from '../../../components/ExportButtons';
import axiosClent from '../../../api/axiosClent';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function GestionUtilisateurs() {
    const [users, setUsers] = useState([]);
    const [afficheConfirme, setAfficheConfirme] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axiosClent.get('/users'); // Update API path if needed
                setUsers(response.data);
            } catch (error) {
                console.error('Erreur de chargement des utilisateurs:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    // Delete logic
    const handleDeleteClick = (user) => {
        setUserToDelete(user);
        setAfficheConfirme(true);
    };

    const cancelDelete = () => setAfficheConfirme(false);

    const confirmDelete = async () => {
        if (!userToDelete) return;
        try {
            await axiosClent.delete(`/users/${userToDelete.user_id}`); // Adjust endpoint
            setUsers(prev => prev.filter(u => u.user_id !== userToDelete.user_id));
            toast.success('Utilisateur supprimé avec succès');
        } catch (error) {
            console.error('Erreur de suppression:', error);
            toast.error('Erreur lors de la suppression');
        } finally {
            setAfficheConfirme(false);
        }
    };

    // Filtering & pagination
    const {
        lignesAffichees,
        handleFilterChange,
        currentPage,
        setCurrentPage,
        totalPages,
        filteredData,
        maxRows,
    } = useFiltragePagination(users, 5);

    return (
        <>
            <Header />
            <div className="container">
                <div className="container_header">
                    <div className="container_header_right">
                        <h1 className="container_title">Gestion des utilisateurs</h1>
                        <p className="container_subtitle">Liste des comptes utilisateurs et leurs rôles</p>
                    </div>
                    <div className="container_header_left">
                        <Link to="/admin/gestion_des_utilisateurs/AddUser" className="btn_link">
                            <span><FaPlus /></span> Ajouter un utilisateur
                        </Link>
                    </div>
                </div>

                <div className="container_content">
                    <div className="exportFiltrage">

                        <FilterTable
                            filterOptions={[
                                { label: "Prenom", value: "first_name" },
                                { label: "Nom", value: "last_name" },
                                { label: "Email", value: "email" },
                                { label: "Rôle", value: "role.role_label" },
                                { label: "Service", value: "service.service_name" },
                                { label: "Date de création", value: "created_at" },
                                { label: "Dernière connexion", value: "last_login" }
                            ]}
                            data={users}
                            onFilterChange={handleFilterChange}
                        />
                        <ExportButtons
                            data={users}
                            fileName="Liste_des_utilisateurs"
                            columns={["name", "email", "role", "created_at", "last_login"]}
                        />
                    </div>

                    <div >
                        <table className="table">
                            <thead className="table-header">
                            <tr>
                                <th>Prenom</th>
                                <th>Nom</th>
                                <th>Email</th>
                                <th>Rôle</th>
                                <th>Service</th>
                                <th>Date de création</th>
                                <th>Dernière connexion</th>
                                <th>Actions</th>
                            </tr>
                            </thead>
                            <tbody className="table-body">
                            {lignesAffichees.map(user => (
                                <tr key={user.user_id}>
                                    <td>{user.first_name}</td>
                                    <td>{user.last_name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role?.role_label || '—'}</td>
                                    <td>{user.service?.service_name || '—'}</td>
                                    <td>{new Date(user.created_at).toLocaleString()}</td>
                                    <td>{user.last_login ? new Date(user.last_login).toLocaleString() : 'Jamais connecté'}</td>
                                    <td className="table_action">
                                            <Link to={`/admin/gestion_des_utilisateurs/ModifyUser/${user.user_id}`}> <span><FaPenToSquare /></span> </Link>
                                            <button onClick={() => handleDeleteClick(user)}>  <span><FaRegTrashAlt /></span></button>
                                            <Link to={`/admin/gestion_des_utilisateurs/PlusDetailsUser/${user.user_id}`}>  <span><PiDotsThreeOutlineVerticalLight /></span></Link>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        {loading && <p className="loading-text">Chargement des utilisateurs...</p>}
                        {!loading && lignesAffichees.length === 0 && <td colSpan={4} style={{ padding: 12 }}>Aucun utilisateur trouvé.</td>}
                    </div>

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
                <ToastContainer autoClose={2000} />
            </div>
        </>
    );
}

export default GestionUtilisateurs;
