import React from 'react';
import Header from '../../../components/Header';
import { FaList, FaPlus, FaSearch, FaRegTrashAlt } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link } from 'react-router-dom';

function ListeEquipements() {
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
            <Link to={'/admin/equipements/categorie'} className='btn_link'><span><FaList /></span> Catégorie Equipement</Link>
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
              <tr>
                <td>#6548</td>
                <td>OEQT-M1</td>
                <td>Mécanique & Machines</td>
                <td>MEC-65A3D9Z2</td>
                <td>A1-R2-S3</td>
                <td>2025-12-31</td>
                <td>
                  <span className="status en_cour">En Cour</span>
                </td>
                <td className='table_action'>
                  <span><FaPenToSquare /></span>
                  <span><FaRegTrashAlt /></span>
                  <span><PiDotsThreeOutlineVerticalLight /></span>
                </td>
              </tr>
              <tr>
                <td>#6548</td>
                <td>OEQT-M1</td>
                <td>Mécanique & Machines</td>
                <td>MEC-65A3D9Z2</td>
                <td>A1-R2-S3</td>
                <td>2025-12-31</td>
                <td>
                  <span className="status termine">Termine</span>
                </td>
                <td className='table_action'>
                  <span><FaPenToSquare /></span>
                  <span><FaRegTrashAlt /></span>
                  <span><PiDotsThreeOutlineVerticalLight /></span>
                </td>
              </tr>
              <tr>
                <td>#6548</td>
                <td>OEQT-M1</td>
                <td>Mécanique & Machines</td>
                <td>MEC-65A3D9Z2</td>
                <td>A1-R2-S3</td>
                <td>2025-12-31</td>
                <td>
                  <span className="status en_cour">En Cour</span>
                </td>
                <td className='table_action'>
                  <span><FaPenToSquare /></span>
                  <span><FaRegTrashAlt /></span>
                  <span><PiDotsThreeOutlineVerticalLight /></span>
                </td>
              </tr>
              <tr>
                <td>#6548</td>
                <td>OEQT-M1</td>
                <td>Mécanique & Machines</td>
                <td>MEC-65A3D9Z2</td>
                <td>A1-R2-S3</td>
                <td>2025-12-31</td>
                <td>
                  <span className="status termine">Termine</span>
                </td>
                <td className='table_action'>
                  <span><FaPenToSquare /></span>
                  <span><FaRegTrashAlt /></span>
                  <span><PiDotsThreeOutlineVerticalLight /></span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>



      </div>

    </>
  )
}

export default ListeEquipements
