import { FaChevronLeft } from "react-icons/fa";
import Header from '../../../components/Header';
import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import axiosClient from "../../../api/axiosClent";

function ModifyUser() {
    const handleRetour = () => {
        window.history.back();
    }

    const { id } = useParams();
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        telephone: '',
        role: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClient.get(`/users/${id}`);
                const user = response.data;

                if (user) {
                    setFormData({
                        name: user.name || '',
                        email: user.email || '',
                        telephone: user.telephone || '',
                        role: user.role || ''
                    });
                } else {
                    setErreur('Utilisateur non trouvé');
                }
            } catch (err) {
                setErreur("Erreur lors de la récupération de l'utilisateur");
                console.error(err);
            }
        };

        fetchData();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.put(`/users/${id}`, formData);
            setSucces('Utilisateur mis à jour avec succès!');
            setErreur('');
        } catch (err) {
            setErreur('Erreur lors de la mise à jour');
            setSucces('');
            console.error(err);
        }
    };

    return (
        <>
            <Header />
            <div className='container'>
                <div className='container_header'>
                    <div className='container_header_right'>
                        <h1 className='container_title'>Modifier un utilisateur</h1>
                        <p className='container_subtitle'>Modifiez le formulaire pour mettre à jour un utilisateur.</p>
                        <span className="retour" onClick={handleRetour}><FaChevronLeft /> Retour</span>
                    </div>
                </div>

                <div className="container_content">
                    <div className="container_formulaire">
                        <form onSubmit={handleSubmit}>
                            {erreur && <p className="form-error">{erreur}</p>}
                            {succes && <p className="form-success">{succes}</p>}

                            <div className="form-grid">
                                <div className="form-item">
                                    <label htmlFor="name">Nom</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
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
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-grid">

                                <div className="form-item">
                                    <label htmlFor="role">Rôle</label>
                                    <select
                                        id="role"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Sélectionner un rôle</option>
                                        <option value="admin">Admin</option>
                                        <option value="superviseur">Superviseur</option>
                                        <option value="utilisateur">Utilisateur</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-button">
                                <button type="submit" className="btn_submit">Mettre à jour</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ModifyUser;
