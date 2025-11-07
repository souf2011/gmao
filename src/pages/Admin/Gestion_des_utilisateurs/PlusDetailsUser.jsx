import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import userImage from '../../../assets/images/random-user.jpg';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import axiosClent from "../../../Api/AxiosClent.js";
import { toast } from "react-toastify";

function PlusDetailsUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [showMore, setShowMore] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const toggleDetails = () => setShowMore(prev => !prev);

    const handleBack = () => window.history.back();

    const calculateAge = (birthdate) => {
        if (!birthdate) return "Non renseigné";
        const birth = new Date(birthdate);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
        return `${age} ans`;
    };

    const handleDeleteClick = () => setShowConfirm(true);

    const confirmDelete = async () => {
        try {
            await axiosClent.delete(`/users/${id}`);
            toast.success("Utilisateur supprimé avec succès !");
            setShowConfirm(false);
            navigate('/admin/gestion_des_utilisateurs/main_gestion');
        } catch (error) {
            console.error("Erreur lors de la suppression :", error);
            toast.error("Impossible de supprimer l'utilisateur.");
            setShowConfirm(false);
        }
    };

    const cancelDelete = () => setShowConfirm(false);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axiosClent.get(`/users/${id}`);
                setUser(response.data);
            } catch (error) {
                console.error('Erreur lors de la récupération des données utilisateur :', error);
            }
        };
        fetchUser();
    }, [id]);

    if (!user) return <p>Chargement des informations utilisateur...</p>;

    const { first_name, last_name, email, role, phone, address, birthdate, created_at, updated_at, image } = user;

    return (
        <>
            <Header />
            <div className='container'>
                {/* Header */}
                <div className='container_header'>
                    <div className='container_header_right'>
                        <h1 className='container_title'>Détail utilisateur</h1>
                        <p className='container_subtitle'>Cette section présente les informations d'utilisateur</p>
                        <span className="retour" onClick={handleBack}><FaChevronLeft /> retour</span>
                    </div>
                </div>

                {/* Profile Section */}
                <div className="container_content">
                    <div className="container_profile">
                        <div className="equipementDtail">
                            {/* Left Section */}
                            <div className="equipementDtail_left">
                                <div className="equipement">
                                    <img
                                        src={userImage}
                                        alt="utilisateur"
                                        style={{
                                            width: '300px',
                                            height: '300px',
                                            borderRadius: '50%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                    <div className='info'>
                                        <h2>{first_name} {last_name}</h2>
                                        <p>{email}</p>
                                    </div>
                                </div>

                                <div className='historique'>
                                    <Link>Historique des connexions</Link>
                                    <Link>Rôles attribués</Link>
                                </div>
                            </div>

                            {/* Right Section */}
                            <div className="equipementDtail_right">
                                <div className="equipementDtail_right_header">
                                    <div className="equipementDtail_right_header_top">
                                        <h2>Informations</h2>
                                        <div className="info">
                                            <p><strong>Nom :</strong> {first_name}</p>
                                            <p><strong>Prénom :</strong> {last_name}</p>
                                            <p><strong>Email :</strong> {email}</p>
                                            <p><strong>Rôle :</strong> {role?.role || 'Non attribué'}</p>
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
                                                <p><strong>Téléphone :</strong> {phone || 'Non renseigné'}</p>
                                                <p><strong>Adresse :</strong> {address || 'Non renseignée'}</p>
                                                <p><strong>Âge :</strong> {calculateAge(birthdate)}</p>
                                                <p><strong>Date de création :</strong> {created_at ? new Date(created_at).toLocaleDateString() : '---'}</p>
                                                <p><strong>Dernière mise à jour :</strong> {updated_at ? new Date(updated_at).toLocaleDateString() : '---'}</p>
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
