import { FaChevronLeft } from "react-icons/fa";
import Header from '../../../components/Header';
import { useState } from 'react';
import axiosClent from '../../../api/axiosClent';
import {useNavigate} from "react-router-dom";



function AddUser() {
    const [formData, setFormData] = useState({});
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const navigate = useNavigate();
    const handleRetour = () => {
        window.history.back();
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requiredFields = ['name', 'email', 'password', 'role','Confirmpassword'];
        const isValid = requiredFields.every(field => (formData[field] || '').trim() !== '');
        if (formData.password !== formData.Confirmpassword) {
            setErreur("Les mots de passe ne correspondent pas.");
            return;
        }
        if (!isValid) {
            setErreur("Veuillez remplir tous les champs obligatoires.");
            return;
        }

        try {
            // Trim all form fields before sending
            const trimmedData = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password.trim(),
                role: formData.role.trim()
            };
            await axiosClent.post('/users', trimmedData);
            setSucces("Utilisateur ajouté avec succès !");
            setTimeout(() => {
                setSucces('');
                navigate('/admin');
                }, 1000); // Hide the message after 3 seconds

            setErreur('');
            setFormData({ name: '', email: '', password: '', role: '',Confirmpassword: '' });
        } catch (error) {
            console.error(error);
            // If API returns errors, show them:
            if (error.response?.data?.message) {
                setErreur(error.response.data.message);
            } else {
                setErreur("Erreur lors de l'ajout de l'utilisateur.");
            }
            setSucces('');
        }
    };


    return (
        <>
            <Header />
            <div className="container">
                <div className="container_header">
                    <div className="container_header_right">
                        <h1 className="container_title">Ajouter un utilisateur</h1>
                        <p className="container_subtitle">Remplissez le formulaire pour créer un utilisateur.</p>
                        <span className="retour" onClick={handleRetour}><FaChevronLeft /> Retour</span>
                    </div>
                </div>

                <div className="container_content">
                    <div className="container_formulaire">
                        <form onSubmit={handleSubmit}>


                            <div className="form-grid">
                                <div className="form-item">
                                    <label htmlFor="name">Nom complet</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Saisir le nom complet"
                                        value={formData.name || ''}
                                        onChange={handleChange}

                                        required
                                    />
                                </div>
                                <div className="form-item">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="exemple@email.com"
                                        value={formData.email || ''}
                                        onChange={handleChange}
                                        pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-grid">
                                <div className="form-item">
                                    <label htmlFor="password">Mot de passe</label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Saisir un mot de passe"
                                        value={formData.password || ''}
                                        onChange={handleChange}
                                        required
                                        pattern=".{8,20}"
                                        onInvalid={(e) => e.target.setCustomValidity("Le mot de passe doit contenir entre 8 et 20 caractères.")}
                                        onInput={(e) => e.target.setCustomValidity("")}
                                    />

                                </div>
                                <div className="form-item">
                                    <label htmlFor="role">Rôle</label>
                                    <select
                                        id="role"
                                        name="role"
                                        value={formData.role || ''}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Sélectionner un rôle</option>
                                        <option value="admin">Admin</option>
                                        <option value="technicien">Technicien</option>
                                        <option value="responsable_materiel">Responsable matériel</option>
                                        <option value="GestionnaireStock">Gestionnaire du stock</option>
                                        <option value="Acheteur">Acheteur</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-item">
                                <label htmlFor="Confirmpassword">Confirmer votre Mot de passe</label>
                                <input
                                    type="password"
                                    id="Confirmpassword"
                                    name="Confirmpassword"
                                    placeholder="confirmer votre mot de passe"
                                    value={formData.Confirmpassword || ''}
                                    onChange={handleChange}
                                    required
                                    style={{ width: '485px' }}
                                    pattern=".{8,20}"
                                    onInvalid={(e) => e.target.setCustomValidity("Le mot de passe doit contenir entre 8 et 20 caractères.")}
                                    onInput={(e) => e.target.setCustomValidity("")}

                                />
                            </div>


                            {succes && <p style={{ color: 'green' }}>{succes}</p>}
                            {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

                            <div className="form-button">
                                <button type="submit" className="btn_submit">Soumettre</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AddUser;
