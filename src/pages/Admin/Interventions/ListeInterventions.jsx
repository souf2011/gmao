import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import ConfirmationDelete from '../../../components/ConfirmationDelete';
import Pagination from '../../../components/Pagination';
import { FaPlus, FaSearch, FaRegTrashAlt, FaChevronLeft } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link } from 'react-router-dom';
import axios from 'axios';

function ListeInterventions() {
    const [interventions, setInterventions] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const MaxRows = 10;
    const [afficheConfirme, setAfficheConfirme] = useState(false);
    const [interventionToDelete, setInterventionToDelete] = useState(null);

    const Retour = () => window.history.back();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:3000/interventions');
                setInterventions(response.data);
            } catch (err) {
                console.error('Erreur lors de la requête :', err);
            }
        };

        fetchData();
    }, []);

    const filteredInterventions = interventions.filter(item =>
        item.equipement?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalItems = filteredInterventions.length;
    const totalPages = Math.ceil(totalItems / MaxRows);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const currentItems = filteredInterventions.slice((currentPage - 1) * MaxRows, currentPage * MaxRows);

    const handleDeleteClick = (intervention) => {
        setInterventionToDelete(intervention);
        setAfficheConfirme(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`http://localhost:3000/interventions/${interventionToDelete.id}`);
            setInterventions(interventions.filter(item => item.id !== interventionToDelete.id));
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
                <div className="container_header_right">
                    <h1 className="container_title">Liste des Interventions</h1>
                    <span className="retour" onClick={Retour}><FaChevronLeft /> retour</span>
                </div>
                <div className="container_header_left">
                    <Link to="/admin/interventions/DemandeIntervention" className="btn_link">
                        <span><FaPlus /></span> Demande d'Intervention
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
                            placeholder="Search"
                            className="search_input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <label htmlFor="search" className="search_label">
                            <FaSearch className="search_icon" />
                        </label>
                    </div>
                    <div className="select_filter_table" >
                            <select >
                                <option>Fitre avec : Type</option>
                                <option>Type</option>
                                <option>Type</option>
                            </select>
                        </div>
                        <div className="select_filter_table">
                            <select >
                                <option>Tout</option>
                                <option>Type</option>
                                <option>Type</option>
                            </select>
                        </div>
                </div>

                <table className="table">
                    <thead className="table-header">
                        <tr>
                            <th>EQUIPEMENT</th>
                            <th>DESCRIPTION</th>
                            <th>STATUT</th>
                            <th>ETAT</th>
                            <th>RESPONSABLE</th>
                            <th>EMPLACEMENT</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody className="table-body">
                        {currentItems.map((elm) => (
                            <tr key={elm.id}>
                                <td>{elm.equipement}</td>
                                <td>{elm.description}</td>
                                <td>{elm.statut}</td>
                                <td>{elm.etat}</td>
                                <td>{elm.responsable}</td>
                                <td>{elm.emplacement}</td>
                            <td className="table_action">
                            <div className="action-wrapper">
                                <span><FaPenToSquare /></span>
                              <button onClick={() => handleDeleteClick(elm)}>
                               <span><FaRegTrashAlt /></span>
                              </button>
                               <span><PiDotsThreeOutlineVerticalLight /></span>
                            </div>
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

                <ConfirmationDelete
                    affiche={afficheConfirme}
                    onCancel={cancelDelete}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

export default ListeInterventions;
