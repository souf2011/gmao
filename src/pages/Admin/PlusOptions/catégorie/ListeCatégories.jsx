import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from "../../../../components/Header";
import { FaPlus, FaSearch, FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link } from 'react-router-dom';
import mecaniqueImg from "../../../../assets/images/mecanique.png";
import Pagination from "../../../../components/Pagination";
import ConfirmationDelete from '../../../../components/ConfirmationDelete';
import FilterTable from '../../../../components/FilterTable';
import useFiltragePagination from '../../../../hookes/PaginationFiltrage';
import ExportButtons from '../../../../components/ExportButtons';

function ListeCategorie() {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [afficheConfirme, setAfficheConfirme] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  const Retour = () => window.history.back();









  // -----------------------------fetch data categories ----------------->


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:3000/categories');
        setCategories(response.data);
      } catch (err) {
        console.error('Erreur lors de la requête :', err);
      }
    };

    fetchData();
  }, []);



  // --------------------------delete avce confirmation------------------------>

  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setAfficheConfirme(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/categories/${categoryToDelete.id}`);
      setCategories(categories.filter(cat => cat.id !== categoryToDelete.id));
      setAfficheConfirme(false);
    } catch (error) {
      console.error('Erreur lors de la suppression :', error);
    }
  };
  const cancelDelete = () => setAfficheConfirme(false);

  // -----------------------import hook pagination avec filtrage ---------------->
  const {
    selectedType,
    selectedValue,
    handleFilterChange,
    currentPage,
    setCurrentPage,
    totalPages,
    lignesAffichees,
    filteredData,
    maxRows
  } = useFiltragePagination(categories, 4);

  return (
    <>
      <Header />
      <div className="container_header_cat">
        <div className="container_header_right_cat">
          <h1 className="container_title">Liste des Catégories</h1>
          <span className="retour" onClick={Retour}><FaChevronLeft /> retour</span>
        </div>
        <div className="container_header_left_cat">
          <Link to="/admin/PlusOptions/catégorie/AjouterCatégorie" className="btn_link_cat">
            <span><FaPlus /></span> Ajouter une Catégorie
          </Link>
        </div>
      </div>

      <div className="container_content-cat">
        <div className="exportFiltrage">
          {/* filtrage choiser type de filtre */}
          <FilterTable
            filterOptions={[]}
            data={categories}
            onFilterChange={handleFilterChange}
          />
          <ExportButtons
            data={lignesAffichees}
            fileName="Liste des Categries"
            columns={["nom", "description"]}
          />
        </div>

        <table className="table-cat">
          <thead className="table-header-cat">
            <tr>
              <th></th>
              <th>NOM CATÉGORIE</th>
              <th>DESCRIPTION</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody className="table-body-cat">
            {lignesAffichees.length > 0 ? lignesAffichees.map((elm) => (
              <tr key={elm.id}>
                <td className="td_with_image">
                  <img src={mecaniqueImg} alt="Catégorie" className="categorie_image" />
                </td>
                <td>{elm.nom}</td>
                <td>{elm.description}</td>
                <td className='table_action'>
                  <Link to={`/admin/PlusOptions/catégorie/modifier/${elm.id}`}>
                    <span><FaPenToSquare /></span>
                  </Link>
                  <button onClick={() => handleDeleteClick(elm)}>
                    <span><FaRegTrashAlt /></span>
                  </button>
                  <Link to={`/admin/PlusOptions/catégorie/${elm.id}`}>
                    <span><PiDotsThreeOutlineVerticalLight /></span>
                  </Link>
                </td>
              </tr>
            )) :
              <tr>
                <td colSpan={4} style={{ padding: 12 }}>
                  aucune catégorie trouvée
                </td>
              </tr>
            }
          </tbody>
        </table>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          paginate={setCurrentPage}
          maxRows={maxRows}
          totalItems={filteredData.length}
        />
      </div>

      <ConfirmationDelete
        affiche={afficheConfirme}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
    </>
  );
}

export default ListeCategorie;