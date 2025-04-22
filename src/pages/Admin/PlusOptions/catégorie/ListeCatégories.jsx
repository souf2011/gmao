import React, { useState } from 'react';
import Header from "../../../../components/Header";
import { FaPlus, FaSearch, FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link } from 'react-router-dom';
import mecaniqueImg from "../../../../assets/images/mecanique.png";
import Pagination from "../../../../components/Pagination";

function ListeCategorie() {
  // -------------------function de retour----------------->
  const Retour = () => {
    window.history.back();
  }
  const [currentPage, setCurrentPage] = useState(1);
  const MaxRows = 4;


  const initialCategories = [
    { nom: 'Mécanique & Machine', description: 'Regroupe l\'ensemble des équipements mécaniques...' },
    { nom: 'Mécanique & Machine', description: 'Regroupe l\'ensemble des équipements mécaniques...' },
    { nom: 'Mécanique & Machine', description: 'Regroupe l\'ensemble des équipements mécaniques...' },
    { nom: 'Mécanique & Machine', description: 'Regroupe l\'ensemble des équipements mécaniques...' },
    { nom: 'Mécanique & Machine', description: 'Regroupe l\'ensemble des équipements mécaniques...' },
    { nom: 'Mécanique & Machine', description: 'Regroupe l\'ensemble des équipements mécaniques...' },
  ];

  const totalItems = initialCategories.length;
  const totalPages = Math.ceil(totalItems / MaxRows);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const currentItems = initialCategories.slice((currentPage - 1) * MaxRows, currentPage * MaxRows);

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
        <div className="filter_table">
          <div className="search">
            <input
              type="text"
              id="search"
              name="search"
              placeholder="Rechercher une catégorie"
              className="search_input"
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
            {currentItems.map((category, index) => (
              <tr key={index}>
                <td className="td_with_image">
                  <img
                    src={mecaniqueImg}
                    alt="Mécanique"
                    className="categorie_image"
                  />
                </td>
                <td>{category.nom}</td>
                <td>{category.description}</td>
                <td className="table_action">
                  <span><FaPenToSquare /></span>
                  <span><FaRegTrashAlt /></span>
                  <span><PiDotsThreeOutlineVerticalLight /></span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Composant Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          paginate={paginate}
          MaxRows={MaxRows}
          totalItems={totalItems}
        />
      </div>
    </>
  );
}

export default ListeCategorie;
