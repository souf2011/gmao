import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import { FaPlus, FaRegTrashAlt } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link } from 'react-router-dom';
import FilterTable from '../../../components/FilterTable';
import Pagination from '../../../components/Pagination';
import { toast, ToastContainer } from 'react-toastify';
import axiosClent from '../../../api/axiosClent';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import useFiltragePagination from '../../../hookes/PaginationFiltrage';
import 'react-toastify/dist/ReactToastify.css';
import ExportButtons from "../../../components/ExportButtons.jsx";

function GestionUtilisateurs() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    // Hook filtrage + pagination
    const {
        handleFilterChange,
        currentPage,
        setCurrentPage,
        totalPages,
        lignesAffichees,
        filteredData,
        maxRows
    } = useFiltragePagination(users, {}, 5);

    // Fetch users
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axiosClent.get('/users');
                setUsers(res.data);
            } catch (err) {
                console.error(err);
                toast.error("Erreur lors du chargement des utilisateurs");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    // Delete logic
    const handleDeleteClick = (user) => {
        setUserToDelete(user);
        setShowDeleteConfirm(true);
    };

    const cancelDelete = () => setShowDeleteConfirm(false);

    const confirmDelete = async () => {
        if (!userToDelete) return;
        try {
            await axiosClent.delete(`/users/${userToDelete.user_id}`);
            setUsers(prev => prev.filter(u => u.user_id !== userToDelete.user_id));
            toast.success("Utilisateur supprimé avec succès");
        } catch (err) {
            console.error(err);
            toast.error("Erreur lors de la suppression");
        } finally {
            setShowDeleteConfirm(false);
        }
    };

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
                            onFilterChange={handleFilterChange}
                        />

                        <ExportButtons
                                data={users}
                                fileName="Liste des Equipements"
                                columns={["first_name", "last_name", "email", "role.role_label", "service.service_name"]}
                        />


                    </div>

                    {loading && <p className="loading-text">Chargement des utilisateurs...</p>}

                    <table className="table">
                        <thead className="table-header">
                        <tr>
                            <th>Prenom</th>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Rôle</th>
                            <th>Service</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody className="table-body">
                        {lignesAffichees.length > 0 ? (
                            lignesAffichees.map(u => (
                                <tr key={u.user_id}>
                                    <td>{u.first_name}</td>
                                    <td>{u.last_name}</td>
                                    <td>{u.email}</td>
                                    <td>{u.role?.role_label || '—'}</td>
                                    <td>{u.service?.service_name || '—'}</td>
                                    <td className="table_action">
                                        <Link to={`/admin/gestion_des_utilisateurs/ModifyUser/${u.user_id}`}>
                                            <span><FaPenToSquare /></span>
                                        </Link>
                                        <button onClick={() => handleDeleteClick(u)}>
                                            <span><FaRegTrashAlt /></span>
                                        </button>
                                        <Link to={`/admin/gestion_des_utilisateurs/PlusDetailsUser/${u.user_id}`}>
                                            <span><PiDotsThreeOutlineVerticalLight /></span>
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} style={{ textAlign: 'center', padding: 12 }}>
                                    Aucun utilisateur trouvé
                                </td>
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
                        affiche={showDeleteConfirm}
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
