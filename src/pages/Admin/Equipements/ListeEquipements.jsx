import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import { FaList, FaPlus, FaSearch, FaRegTrashAlt } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link } from 'react-router-dom';
import Pagination from '../../../components/Pagination';
import ConfirmationDelete from '../../../components/ConfirmationDelete';

function ListeEquipements() {

  const [equipements, setEquipements] = useState([]);

  // --------------------start Data--------------------->
  useEffect(() => {
    // utilise fack data apres change par api 
    const fetchData = () => {
      const data = [
        { id: "#6554", Nom: "OEQT-M7", Categorie: "Chimique", N_Serie: "CHE-98B6C7V8", Emplacement: "G7-R5-S4", Garantie: "2030-09-30", status: "En Cour" },
        { id: "#6554", Nom: "OEQT-M7", Categorie: "Chimique", N_Serie: "CHE-98B6C7V8", Emplacement: "G7-R5-S4", Garantie: "2030-09-30", status: "En Cour" },
        { id: "#6554", Nom: "OEQT-M7", Categorie: "Chimique", N_Serie: "CHE-98B6C7V8", Emplacement: "G7-R5-S4", Garantie: "2030-09-30", status: "En Cour" },
        { id: "#6554", Nom: "OEQT-M7", Categorie: "Chimique", N_Serie: "CHE-98B6C7V8", Emplacement: "G7-R5-S4", Garantie: "2030-09-30", status: "En Cour" },
        { id: "#6554", Nom: "OEQT-M7", Categorie: "Chimique", N_Serie: "CHE-98B6C7V8", Emplacement: "G7-R5-S4", Garantie: "2030-09-30", status: "En Cour" },
        { id: "#6554", Nom: "OEQT-M7", Categorie: "Chimique", N_Serie: "CHE-98B6C7V8", Emplacement: "G7-R5-S4", Garantie: "2030-09-30", status: "En Cour" },
        { id: "#6555", Nom: "OEQT-M8", Categorie: "Instrumentation", N_Serie: "INS-56A3B2Y7", Emplacement: "H8-R6-S2", Garantie: "2026-12-05", status: "Terminé" },
        { id: "#6555", Nom: "OEQT-M8", Categorie: "Instrumentation", N_Serie: "INS-56A3B2Y7", Emplacement: "H8-R6-S2", Garantie: "2026-12-05", status: "Terminé" },
        { id: "#6555", Nom: "OEQT-M8", Categorie: "Instrumentation", N_Serie: "INS-56A3B2Y7", Emplacement: "H8-R6-S2", Garantie: "2026-12-05", status: "Terminé" },
        { id: "#6555", Nom: "OEQT-M8", Categorie: "Instrumentation", N_Serie: "INS-56A3B2Y7", Emplacement: "H8-R6-S2", Garantie: "2026-12-05", status: "Terminé" },
        { id: "#6555", Nom: "OEQT-M8", Categorie: "Instrumentation", N_Serie: "INS-56A3B2Y7", Emplacement: "H8-R6-S2", Garantie: "2026-12-05", status: "Terminé" },
        { id: "#6555", Nom: "OEQT-M8", Categorie: "Instrumentation", N_Serie: "INS-56A3B2Y7", Emplacement: "H8-R6-S2", Garantie: "2026-12-05", status: "Terminé" },
      ];

      setEquipements(data);
    };

    fetchData();
  }, []);
  // --------------------end Data--------------------->

      // -------------------confirmation------------------------>
      const [afficheConfirme, setAfficheConfirme] = useState(false);
      const handleDeleteClick = () => {
          setAfficheConfirme(true);
      };
      const confirmDelete = () => {
          setAfficheConfirme(false);
      };
      const cancelDelete = () => {
          setAfficheConfirme(false);
      };
      // ------------------end-confirmation------------------------>
  
  


  // ------------------pagination----------------------->
  const [currentPage, setCurrentPage] = useState(1);
  const MaxRows = 4;

  const totalPages = Math.ceil(equipements.length / MaxRows);
  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  const dernierIndex = currentPage * MaxRows;
  const premierIndex = dernierIndex - MaxRows;
  const lignesAffichees = equipements.slice(premierIndex, dernierIndex);

  // -----------------end-pagination----------------------->








  return (
    <>
      <Header />
      <div className='container'>

        <div className='container_header'>
          <div className='container_header_right'>
            <h1 className='container_title'>Liste des équipements</h1>
            <p className='container_subtitle'>Consultez ci-dessous les équipements disponibles et leur statut.</p>
          </div>
          <div className='container_header_left'>
            <Link to={'/admin/equipements/catégorie/ListeCatégories'} className='btn_link'><span><FaList /></span> Catégorie Equipement</Link>
            <Link to={'/admin/equipements/AjouterEquipement'} className='btn_link'><span><FaPlus /></span> Ajouter un équipement</Link>
          </div>
        </div>

        <div className="container_content">
          <div className="filter_table">
            <div className="search">
              <input type="text" id="search" name="search" placeholder="Rechercher un équipement" className="search_input" />
              <label htmlFor="search" className="search_label"> <FaSearch className="search_icon" />  </label>
            </div>
            <div className="select_filter_table">
              <select >
                <option>Tout</option>
                <option>En cours</option>
                <option>Terminé</option>
              </select>
            </div>
          </div>

          <table className="table">
            <thead className="table-header">
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>N° Série</th>
                <th>Emplacement</th>
                <th>Garantie</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {lignesAffichees.map((elm, i) => (
                <tr key={i}>
                  <td>{elm.id}</td>
                  <td>{elm.Nom}</td>
                  <td>{elm.Categorie}</td>
                  <td>{elm.N_Serie}</td>
                  <td>{elm.Emplacement}</td>
                  <td>{elm.Garantie}</td>
                  <td>
                    <span className={`status ${elm.status === 'En Cour' ? 'en_cour' : 'termine'}`}>
                      {elm.status}
                    </span>
                  </td>
                  <td className='table_action'>
                    <span><FaPenToSquare /></span>
                    <button  onClick={() => handleDeleteClick(elm)}>  <span><FaRegTrashAlt /></span></button>
                    <span><PiDotsThreeOutlineVerticalLight /></span>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* ----------------componant pagination--------------------- */}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          paginate={paginate}
          MaxRows={MaxRows}
          totalItems={equipements.length}
        />
            {/* ----------------componant ConfirmationDelete--------------------- */}

            <ConfirmationDelete
                    affiche={afficheConfirme}
                    onCancel={cancelDelete}
                    onConfirm={confirmDelete}
                />
      </div >

    </>
  )
}

export default ListeEquipements
