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

function ListeCategorie() {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const MaxRows = 4;
  const [afficheConfirme, setAfficheConfirme] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  const Retour = () => window.history.back();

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

  const filteredCategories = categories.filter(cat =>
    cat.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalItems = filteredCategories.length;
  const totalPages = Math.ceil(totalItems / MaxRows);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const currentItems = filteredCategories.slice((currentPage - 1) * MaxRows, currentPage * MaxRows);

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

  return (
    <>
      <Header />
      <div className="container_header_cat">
        <div className="container_header_right_cat">
          <h1 className="container_title">Liste des Catégories</h1>
          <span className="retour" onClick={Retour}><FaChevronLeft /> retour</span>
        </div>
        <div className="container_header_left_cat">
          <Link to="/admin/equipements/catégorie/AjouterCatégorie" className="btn_link_cat">
            <span><FaPlus /></span> Ajouter une Catégorie
          </Link>
        </div>
      </div>

      <div className="container_content-cat">
        <div className="filter_table">
          <div className="search">
            <input
              type="text"
              id="search"
              name="search"
              placeholder="Rechercher une catégorie"
              className="search_input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <label htmlFor="search" className="search_label">
              <FaSearch className="search_icon" />
            </label>
          </div>
          <div className="select_filter_table">
            <select>
              <option>Status : Tous</option>
              <option>Mécanique & Machine</option>
            </select>
          </div>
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
            {currentItems.map((elm) => (
              <tr key={elm.id}>
                <td className="td_with_image">
                  <img src={mecaniqueImg} alt="Catégorie" className="categorie_image" />
                </td>
                <td>{elm.nom}</td>
                <td>{elm.description}</td>
                <td className='table_action'>
                  <Link to={`/admin/equipements/catégorie/modifier/${elm.id}`}>
                    <span><FaPenToSquare /></span>
                  </Link>
                  <button onClick={() => handleDeleteClick(elm)}>
                    <span><FaRegTrashAlt /></span>
                  </button>
                  <Link to={`/admin/equipements/catégorie/${elm.id}`}>
                    <span><PiDotsThreeOutlineVerticalLight /></span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          paginate={paginate}
          MaxRows={MaxRows}
          totalItems={totalItems}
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
