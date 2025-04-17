import { FaList } from "react-icons/fa";
import Header from '../../../components/Header';
import { Link } from "react-router-dom";
import { IoImageOutline } from "react-icons/io5";
import { useState } from "react";

function AjouterEquipement() {
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [etape, setEtape] = useState(1);
    const [formData, setFormData] = useState({
        Nom_Equipement: '',
        Categorie_Equipement: '',
        N_Serie: '',
        Compteur: '',
        Type_Moteur: '',
        Emplacement: '',
        Date_Acquisition: '',
        Image_Emplacement: null,
        Responsable: '',
        Fin_Garantie: '',
        Prix_Acquisition: '',
        Prix_Location: '',
        Nom_Fichier: '',
        Fichier_file: '',
        Commentaire:''
    });
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value
        });
    };
    const nextEtape = (e) => {
        e.preventDefault();
        if (etape === 1) {
            const requiredInputs = [
                'Nom_Equipement',
                'Categorie_Equipement',
                'N_Serie',
                'Compteur',
                'Type_Moteur',
                'Emplacement',
                'Date_Acquisition'
            ];


            const isValid = requiredInputs.every(field => formData[field].trim() !== '');
            if (!isValid) {
                setErreur('Veuillez remplir tous les champs obligatoires');
            }
            else {
                setEtape(etape + 1);
                setErreur('');
            }

        }
    };

    const precedant = () => {
        setEtape(etape - 1);
    };



    const handleSubmit = (e) => {
        e.preventDefault();
        setSucces('Formulaire soumis avec succès!');
    };

    return (
        <>
            <Header />
            <div className='container'>
                <div className='container_header'>
                    <div className='container_header_right'>
                        <h1 className='container_title'>Ajouter un équipement</h1>
                        <p className='container_subtitle'>Complétez le formulaire pour ajouter un équipement au système SGTM.</p>
                    </div>
                    <div className='container_header_left'>
                        <Link to={'/admin/equipements/categorie'} className='btn_link'><span><FaList /></span> Catégorie Equipement</Link>
                    </div>
                </div>

                <div className="container_content">
                    <div className="container_formulaire">
                        <form onSubmit={handleSubmit}>

                            {/* --------------message erreur--------------- */}
                            {erreur && <p className="form-error">{erreur}</p>}

                            {/* --------------partie 1 de formulaire--------------- */}

                            {etape === 1 && (
                                <div className="first_partie_form">
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="Nom_Equipement">Nom de l'équipement<span>*</span></label>
                                            <input type="text" id="Nom_Equipement" name="Nom_Equipement" placeholder="Saisir le nom" value={formData.Nom_Equipement} onChange={handleChange} required />
                                        </div>
                                        <div className="form-item">
                                            <label htmlFor="Categorie_Equipement">Catégorie Equipement <span>*</span></label>
                                            <select id="Categorie_Equipement" name="Categorie_Equipement" value={formData.Categorie_Equipement} onChange={handleChange} required>
                                                <option value="" disabled>Choisissez une catégorie</option>
                                                <option value="syndicale">Adhésion Syndicale</option>
                                                <option value="sportif">Adhésion Club Sportif</option>
                                                <option value="autre">Autre type d'adhésion</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="N_Serie">N° Série<span>*</span></label>
                                            <input type="text" id="N_Serie" name="N_Serie" placeholder="Saisir le N° série" value={formData.N_Serie} onChange={handleChange} required />
                                        </div>
                                        <div className="form-item">
                                            <label htmlFor="Compteur">Compteur<span>*</span></label>
                                            <input type="text" id="Compteur" name="Compteur" placeholder="Valeur compteur" value={formData.Compteur} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="Type_Moteur">Type de Moteur<span>*</span></label>
                                            <input type="text" id="Type_Moteur" name="Type_Moteur" placeholder="Type de moteur" value={formData.Type_Moteur} onChange={handleChange} required />
                                        </div>
                                        <div className="form-item">
                                            <label htmlFor="Emplacement">Emplacement<span>*</span></label>
                                            <input type="text" id="Emplacement" name="Emplacement" placeholder="Emplacement" value={formData.Emplacement} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="Date_Acquisition">Date d'acquisition<span>*</span></label>
                                            <input type="date" id="Date_Acquisition" name="Date_Acquisition" value={formData.Date_Acquisition} onChange={handleChange} required />
                                        </div>
                                        <div className="form-item">
                                            <label htmlFor="Image_Emplacement">Image de l'équipement</label>
                                            <input type="file" id="Image_Emplacement" name="Image_Emplacement" style={{ display: 'none' }} onChange={handleChange} />
                                            <label htmlFor="Image_Emplacement" className="label_image">
                                                <div className="input_image">
                                                    <span>Image (optionnel)</span>
                                                    <span><IoImageOutline /></span>
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="form-button">
                                        <button className="btn_submit" onClick={nextEtape}>Suivant</button>
                                    </div>
                                </div>
                            )}

                            {/* --------------partie 2 de formulaire--------------- */}

                            {etape === 2 && (
                                <div className="secand_partie_form">
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="Responsable">Personne responsable</label>
                                            <input type="text" id="Responsable" name="Responsable" placeholder="Choisissez Responsable de l'équipement" value={formData.responsable} onChange={handleChange} />
                                        </div>
                                        <div className="form-item">
                                            <label htmlFor="Fin_Garantie">Date Fin de garantie</label>
                                            <input type="date" id="Fin_Garantie" name="Fin_Garantie" value={formData.Fin_Garantie} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="Prix_Acquisition">Prix d'acquisition</label>
                                            <input type="text" id="Prix_Acquisition" name="Prix_Acquisition" placeholder="Saisir le prix d'acquisition" value={formData.responsable} onChange={handleChange} />
                                        </div>
                                        <div className="form-item">
                                            <label htmlFor="Prix_Location">Prix de location</label>
                                            <input type="text" id="Prix_Location" name="Prix_Location" placeholder="Saisir le prix de location" value={formData.Prix_Location} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="Nom_Fichier">Nom de fichier</label>
                                            <input type="text" id="Nom_Fichier" name="Nom_Fichier" placeholder="Saisir le nom de fichier" value={formData.Nom_Fichier} onChange={handleChange} />
                                        </div>
                                        <div className="form-item">
                                            <label htmlFor="Fichier_file">Choisir un fichier</label>
                                            <input type="file" id="Fichier_file" name="Fichier_file" value={formData.Fichier_file} onChange={handleChange} style={{ display: 'none' }} />
                                            <label htmlFor="Fichier_file" className="label_image">
                                                <div className="input_image">
                                                    <span>Télecharger le fichier</span>
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-item">
                                            <label htmlFor="Commentaire">Commentaire</label>
                                            <textarea name="Commentaire" id="Commentaire" placeholder="Commentaire..." value={formData.Commentaire} onChange={handleChange}></textarea>
                                        </div>
                                        <div className="form-item">
                                       
                                        </div>
                                    </div>

                                    <div className="form-button">
                                        <button type="button" className="btn_annuler" onClick={precedant}>Retour</button>
                                        <button type="submit" className="btn_submit">Soumettre</button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AjouterEquipement;