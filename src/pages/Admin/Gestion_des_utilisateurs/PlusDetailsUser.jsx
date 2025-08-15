import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import userImage from '../../../assets/images/user.png';
import {Link, useNavigate, useParams} from 'react-router-dom';
import { FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import axiosClent from "../../../Api/AxiosClent.js";
import {toast} from "react-toastify";

function PlusDetailsUser() {
    const [showConfirm, setShowConfirm] = useState(false);
    const [user, setUser] = useState(null);
    const { id } = useParams();
    const [showMore, setShowMore] = useState(false);

    const navigate = useNavigate();
    function calculateAge(birthdate) {
        const birth = new Date(birthdate);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    }
    const toggleDetails = () => {
        setShowMore(prev => !prev);
    };

    const handleDeleteClick = () => {
        setShowConfirm(true);
    };

    const confirmDelete = async () => {
        try {
            await axiosClent.delete(`/users/${id}`);
            // Optionally show a success notification
            toast.success("Utilisateur supprimé avec succès !");
            setShowConfirm(false);
            navigate('/admin/gestion_des_utilisateurs/main_gestion');
        } catch (error) {
            console.error("Erreur lors de la suppression :", error);
            toast.error("Impossible de supprimer l'utilisateur.");
            setShowConfirm(false);
        }
    };


    const cancelDelete = () => {
        setShowConfirm(false);
    };

    const handleBack = () => {
        window.history.back();
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axiosClent(`/users/${id}`);
                console.log('User data from API:', response.data);
                setUser(response.data);
            } catch (error) {
                console.error('Erreur lors de la récupération des données utilisateur :', error);
            }
        };

        fetchUser();
    }, [id]);

    return (
        <>
            <Header />
            <div className='container'>
                <div className='container_header'>
                    <div className='container_header_right'>
                        <h1 className='container_title'>Détail utilisateur</h1>
                        <p className='container_subtitle'>Cette section présente les informations d'utilisateur</p>
                        <span className="retour" onClick={handleBack}><FaChevronLeft /> retour</span>
                    </div>
                </div>

                <div className="container_content">
                    <div className="container_profile">
                        <div className="equipementDtail">
                            <div className="equipementDtail_left">
                                <div className="equipement">
                                    <img
                                        src={user && user.image ? `http://localhost:3000/uploads/${user.image}` : userImage}
                                        alt="utilisateur"
                                    />
                                    <div className='info'>
                                        <h2>{user?.first_name}</h2>
                                        <p>{user?.email}</p>
                                    </div>
                                </div>

                                <div className='historique'>
                                    <Link>Historique des connexions</Link>
                                    <Link>Rôles attribués</Link>
                                </div>
                            </div>

                            <div className="equipementDtail_right">
                                <div className="equipementDtail_right_header">
                                    <div className="equipementDtail_right_header_top">
                                        <h2>Informations</h2>
                                        <div className="info">
                                            <p><strong>Nom :</strong> {user?.first_name}</p>
                                            <p><strong>Prenom :</strong> {user?.last_name}</p>
                                            <p><strong>Email :</strong> {user?.email}</p>
                                            <p><strong>Rôle :</strong> {user?.role?.role}</p>
                                        </div>
                                    </div>

                                    <div className="equipementDtail_right_header_bottom">
                                        <button className='btn_more' onClick={toggleDetails}>
                                            <FaPenToSquare /> {showMore ? "Moins de détails" : "Plus de détails"}
                                        </button>

                                        <Link to={`/admin/gestion_des_utilisateurs/ModifyUser/${id}`} className='btn_edit'>
                                            <FaPenToSquare /> Modifier
                                        </Link>

                                        <button className='btn_delete' onClick={handleDeleteClick}>
                                            <FaRegTrashAlt /> Supprimer
                                        </button>

                                        {showMore && (
                                            <div className="more-details">
                                                <h3>Informations complémentaires</h3>
                                                <p><strong>Téléphone :</strong> {user?.phone || 'Non renseigné'}</p>
                                                <p><strong>Adresse :</strong> {user?.address || 'Non renseignée'}</p>
                                                <p><strong>Âge :</strong> {user?.birthdate ? calculateAge(user.birthdate) + ' ans' : 'Non renseigné'}</p>
                                                <p><strong>Date de création :</strong> {user?.created_at ? new Date(user.created_at).toLocaleDateString() : '---'}</p>
                                                <p><strong>Dernière mise à jour :</strong> {user?.updated_at ? new Date(user.updated_at).toLocaleDateString() : '---'}</p>
                                            </div>
                                        )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <ConfirmationDelete
                affiche={showConfirm}
                onCancel={cancelDelete}
                onConfirm={confirmDelete}
            />
        </>
    );
}

export default PlusDetailsUser;
