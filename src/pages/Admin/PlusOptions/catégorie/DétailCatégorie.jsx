import React, { useEffect, useState } from 'react';
import Header from '../../../../components/Header';
import ConfirmationDelete from '../../../../components/ConfirmationDelete';
import { FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import mecaniqueImg from '../../../../assets/images/mecanique.png'; 
function DétailCatégorie() {
  const { id } = useParams(); 
  const [categorie, setCategorie] = useState(null);
  const [afficheConfirme, setAfficheConfirme] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  useEffect(() => {
    
    axios.get(`http://localhost:3000/categories/${id}`)
      .then(res => {
        if (res.data) {
          setCategorie(res.data); 
        } else {
          console.error("Aucune catégorie trouvée pour cet ID.");
        }
      })
      .catch(err => {
        console.error("Erreur lors du chargement de la catégorie :", err);
      });
  }, [id]);

  const handleDeleteClick = () => { 
    setCategoryToDelete(categorie);
    setAfficheConfirme(true);
  };

  const confirmDelete = () => {
    setAfficheConfirme(false);
    setCategorie(null); 
    console.log(`Catégorie ${categoryToDelete.nom} supprimée !`);
  };

  const cancelDelete = () => setAfficheConfirme(false);
  const handleRetour = () => window.history.back(); 

  if (!categorie) {
    return <p>Chargement de la catégorie...</p>; 
  }

  return (
    <>
      <Header />
      <div className='container'>
        <div className='container_header'>
          <div className='container_header_right'>
            <h1 className='container_title'>Détail d'une Catégorie</h1>
            <p className='container_subtitle'>Cette section présente les détails de la catégorie d'équipement</p>
            <span className="retour" onClick={handleRetour}><FaChevronLeft /> retour</span>
          </div>
        </div>

        <div className="container_content">
          <div className="container_Détail_cat">
            <div className="section_Détail">
              <div className="section_Détail_left">
              <img src={mecaniqueImg} alt="Catégorie" />
                <div className='info'>
                  <h2>{categorie.nom}</h2>
                </div>
                <div className="Détail_actions">
                  <Link to={`/admin/equipements/catégorie/modifier/${categorie.id}`} className="btn_edit">
                    <span><FaPenToSquare /></span>Modifier
                  </Link>
                  <button 
                    className="btn_delete" 
                    onClick={handleDeleteClick}
                  >
                    <span><FaRegTrashAlt /></span> Supprimer
                  </button>
                </div>
              </div>
              
              <div className="section_Détail_right">
                <div className="description_header">
                  <strong>Description</strong>
                  <FaPenToSquare className="description_icon" />
                </div>
                <p className="description_text">{categorie.description}</p>
              </div>
            </div>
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

export default DétailCatégorie;
