import { FaChevronLeft, FaList } from "react-icons/fa";
import Header from "../../../../components/Header";
import Sidebare from "../../../../components/Admin/Sidebare";
import { Link } from "react-router-dom";
import { IoImageOutline } from "react-icons/io5";
import { useState } from "react";

function AjouterCategorie() {
    // -------------------function de retour----------------->
    const Retour = () => {
        window.history.back();
    }
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [formData, setFormData] = useState({
        Nom_Categorie: '',
        Image_Categorie: null,
        Commentaire: ''
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.Nom_Categorie.trim()) {
            setErreur('Veuillez saisir le nom de la catégorie');
            setSucces('');
            return;
        }
        // Logique d’envoi au serveur ici
        setSucces('Catégorie ajoutée avec succès!');
        setErreur('');
    };

    return (
        <>
            <Header />
            <div className='container'>
                <div className='container_header'>
                    <div className='container_header_right'>
                        <h1 className='container_title'>Ajouter une Catégorie</h1>
                        <p className='container_subtitle'>
                            Complétez le formulaire pour ajouter une catégorie au système SGTM.
                        </p>
                        <span className="retour" onClick={Retour}><FaChevronLeft /> retour</span>

                    </div>
                    <div className='container_header_left_cat'>
                        <Link to="/admin/equipements/catégorie/ListeCatégories" className='btn_link_cat'>
                            <span><FaList /></span> Liste des Catégories
                        </Link>
                    </div>
                </div>

                <div className="container_content">
                    <div className="container_formulaire">
                        <form onSubmit={handleSubmit}>
                            {erreur && <p className="form-error">{erreur}</p>}


                            <div className="form-categorie">

                                <div className="form-grid">
                                    <div className="form-item">
                                        <label htmlFor="Nom_Categorie">Nom Catégorie<span>*</span></label>
                                        <input
                                            type="text"
                                            id="Nom_Categorie"
                                            name="Nom_Categorie"
                                            placeholder="Saisir le nom de la catégorie"
                                            value={formData.Nom_Categorie}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-item">
                                        <label htmlFor="Image_Categorie">Image (optionnel)</label>
                                        <input
                                            type="file"
                                            id="Image_Categorie"
                                            name="Image_Categorie"
                                            style={{ display: 'none' }}
                                            onChange={handleChange}
                                        />
                                        <label htmlFor="Image_Categorie" className="label_image">
                                            <div className="input_image">
                                                <span>Image (optionnel)</span>
                                                <span><IoImageOutline /></span>
                                            </div>
                                        </label>
                                    </div>
                                </div>


                                <div className="form-item">
                                    <label htmlFor="Commentaire">Commentaire</label>
                                    <textarea
                                        id="Commentaire"
                                        name="Commentaire"
                                        placeholder="Saisir un commentaire..."
                                        value={formData.Commentaire}
                                        onChange={handleChange}
                                        rows="4"
                                    />
                                </div>

                                <div className="form-button">
                                    <button type="submit" className="btn_submit">
                                        Enregistrer Catégorie
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AjouterCategorie;
