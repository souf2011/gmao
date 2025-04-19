import React, { useEffect, useState } from 'react';
import Header from '../../../components/Header';
import { FaList, FaPlus, FaSearch, FaRegTrashAlt } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { PiDotsThreeOutlineVerticalLight } from "react-icons/pi";
import { Link, Links } from 'react-router-dom';
import Pagination from '../../../components/Pagination';
import ConfirmationDelete from '../../../components/ConfirmationDelete';


function ListeIntervenants() {
    const [intervenants, setIntervenants] = useState([]);
    // --------------------start Data--------------------->
    useEffect(() => {
        // utilise fack data apres change par api 
        const fetchData = () => {
            const data = [
                { id: 1, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 2, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 3, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 4, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 5, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 6, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 7, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 8, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
                { id: 9, Nom: "AIT DOUCH Othmane", Poste: "Chef de projet", contrat: "CDI", email: "Othmanedouch@gmail.com", Telephone: "0662247107" },
            ];

            setIntervenants(data);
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


    // --------------------pagination------------------>
    const [currentPage, setCurrentPage] = useState(1);
    const MaxRows = 4;
    const totalPages = Math.ceil(intervenants.length / MaxRows);
    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };
    const dernierIndex = currentPage * MaxRows;
    const premierIndex = dernierIndex - MaxRows;
    const lignesAffichees = intervenants.slice(premierIndex, dernierIndex);
    // --------------------end pagination------------------>



    return (
        <>
            <Header />
            <div className='container'>

                <div className='container_header'>
                    <div className='container_header_right'>
                        <h1 className='container_title'>Liste des intervenants</h1>
                        <p className='container_subtitle'>Gestion des profils des intervenants actifs</p>
                    </div>
                    <div className='container_header_left'>
                        <Link to={'/admin/Intervenants/AjouterIntervenant'} className='btn_link'><span><FaPlus /></span> Ajouter  un Intervenant</Link>
                    </div>
                </div>

                <div className="container_content">
                    <div className="filter_table">
                        <div className="search">
                            <input type="text" id="search" name="search" placeholder="Rechercher un Intervenant" className="search_input" />
                            <label htmlFor="search" className="search_label"> <FaSearch className="search_icon" />  </label>
                        </div>
                        <div className="select_filter_table">
                            <select >
                                <option value="">Tous</option>
                                <option value="Chef de projet">Chef de projet</option>
                                <option value="Responsable marketing">Responsable marketing</option>
                                <option value="Développeur full-stack">Développeur full-stack</option>
                                <option value="Architecte">Architecte</option>
                                <option value="Comptable">Comptable</option>
                                <option value="Directeur général">Directeur général</option>
                                <option value="Ingénieur qualité">Ingénieur qualité</option>
                                <option value="Responsable des ressources humaines">Responsable des ressources humaines</option>
                            </select>
                        </div>
                    </div>

                    <table className="table">
                        <thead className="table-header">
                            <tr>
                                <th> Nom complet</th>
                                <th>Poste</th>
                                <th>Type Contrat</th>
                                <th>E-mail</th>
                                <th>Télephone</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-body">
                            {lignesAffichees.map((elm, i) => (
                                <tr key={i}>
                                    <td>{elm.Nom}</td>
                                    <td>{elm.Poste}</td>
                                    <td>{elm.contrat}</td>
                                    <td>{elm.email}</td>
                                    <td>{elm.Telephone}</td><td className='table_action'>
                                        <span><FaPenToSquare /></span>
                                        <button onClick={() => handleDeleteClick(elm)}>  <span><FaRegTrashAlt /></span></button>
                                        <Link to={`/admin/intervenants/Intervenant/${elm.id}`} > <span><PiDotsThreeOutlineVerticalLight /></span></Link>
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
                    totalItems={intervenants.length}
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

export default ListeIntervenants
