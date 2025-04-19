import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import userImage from '../../../assets/images/user.png';
import { Link } from 'react-router-dom';
import { FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";

function ProfileIntervenant() {
    const [afficheConfirme, setAfficheConfirme] = useState(false);
    const [intervenant, setIntervenant] = useState([]);

    const handleDeleteClick = () => {
        setAfficheConfirme(true);
    };

    const confirmDelete = () => {
        setAfficheConfirme(false);
    };

    const cancelDelete = () => {
        setAfficheConfirme(false);
    };




    const Retour = () => {
        window.history.back();
    };

    useEffect(() => {
        // utilise fack data apres change par api 
        const fetchData = () => {
            const data = [
                {
                    id: 1,
                    image: userImage,
                    Nom: "AIT DOUCH Othmane",
                    Genre: "Homme",
                    DateNaissance: "1996-08-15",
                    Email: "Othmanedouch@gmail.com",
                    Telephone: "0662247107",
                    Poste: "Chef de projet",
                    DateEmbauche: "2022-03-01",
                    TypeContrat: "CDI",
                    Fichiers: "CV_Othmane.pdf"
                }
            ];
            setIntervenant(data);
        };

        fetchData();
    }, []);

    return (
        <>
            <Header />
            <div className='container'>
                <div className='container_header'>
                    <div className='container_header_right'>
                        <h1 className='container_title'>Liste des intervenant</h1>
                        <p className='container_subtitle'>Gestion des profils des intervenant actifs</p>
                        <span className="retour" onClick={Retour}><FaChevronLeft /> retour</span>
                    </div>
                    <div className='container_header_left'>
                        {/* -------------- */}
                    </div>
                </div>
                <div className="container_content">
                    <div className="container_profile">
                        {intervenant.map((elm, i) => (
                            <div key={i} className="section_profil">
                                <div className="section_profil_left">
                                    <img src={elm.image} alt="intervenant" />
                                    <div className='info'>
                                        <h2>{elm.Nom}</h2>
                                        <p> {elm.Poste}</p>
                                    </div>
                                    <div className="profile_actions">
                                        <button className="btn_edit"><span><FaPenToSquare /></span>Modifier</button>
                                        <button className="btn_delete" onClick={() => handleDeleteClick(elm)}>
                                            <span><FaRegTrashAlt /></span> Supprimer
                                        </button>
                                    </div>
                                </div>
                                <div className="section_profil_right">
                                    <p><span> Genre :  </span> {elm.Genre}</p>
                                    <p><span>Date de naissance : </span>  {elm.DateNaissance}</p>
                                    <p><span>Email : </span>  {elm.Email}</p>
                                    <p><span>Téléphone :</span>   {elm.Telephone}</p>
                                    <p><span>Poste :</span>   {elm.Poste}</p>
                                    <p><span>Date d'embauche :</span>   {elm.DateEmbauche}</p>
                                    <p><span>Contrat :</span>   {elm.TypeContrat}</p>
                                    <p><span>Fichier :</span>   <Link to="#">{elm.Fichiers}</Link></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <ConfirmationDelete
                affiche={afficheConfirme}
                onCancel={cancelDelete}
                onConfirm={confirmDelete}
            />
        </>
    );
}

export default ProfileIntervenant;
