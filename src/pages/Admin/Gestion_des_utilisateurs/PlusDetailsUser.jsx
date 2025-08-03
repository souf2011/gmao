import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import userImage from '../../../assets/images/user.png';
import { Link, useParams } from 'react-router-dom';
import { FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import axiosClent from "../../../Api/AxiosClent.js";

function PlusDetailsUser() {
    const [showConfirm, setShowConfirm] = useState(false);
    const [user, setUser] = useState(null);
    const { id } = useParams();
    console.log("User ID:", id);
    const handleDeleteClick = () => {
        setShowConfirm(true);
    };

    const confirmDelete = () => {
        // TODO: delete logic here (axios/fetch)
        setShowConfirm(false);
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
                setUser(response.data); // Axios puts JSON in response.data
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
                                        <h2>{user?.name}</h2>
                                        <p>{user?.email}</p>
                                    </div>
                                </div>

                                <div className='historique'>
                                    {/* You can add links like user activity/history if needed */}
                                    <Link>Historique des connexions</Link>
                                    <Link>Rôles attribués</Link>
                                </div>
                            </div>

                            <div className="equipementDtail_right">
                                <div className="equipementDtail_right_header">
                                    <div className="equipementDtail_right_header_top">
                                        <h2>Informations</h2>
                                        <div className="info">
                                            <p><strong>Nom :</strong> {user?.name}</p>
                                            <p><strong>Email :</strong> {user?.email}</p>
                                            <p><strong>Rôle :</strong> {user?.role}</p>
                                            {/* Add more fields if available */}
                                        </div>
                                    </div>

                                    <div className="equipementDtail_right_header_bottom">
                                        <Link to={`/admin/gestion_des_utilisateurs/PlusDetails/${id}`} className='btn_more'>
                                            <FaPenToSquare /> Plus de détails
                                        </Link>
                                        <Link to={`/admin/gestion_des_utilisateurs/PlusDetails/${id}`} className='btn_edit'>
                                            <FaPenToSquare /> Modifier
                                        </Link>
                                        <button className='btn_delete' onClick={handleDeleteClick}>
                                            <FaRegTrashAlt /> Supprimer
                                        </button>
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
