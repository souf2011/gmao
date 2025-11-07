import { FaChevronLeft } from "react-icons/fa";
import Header from '../components/Header';
import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import axiosClent from "../api/axiosClent";
import Sidebare from "../components/Admin/Sidebare";

function ConfirmUser() {
    const handleRetour = () => window.history.back();
    const { id } = useParams();

    const [roles, setRoles] = useState([]);
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        role_id: '',
        service_id: '',
    });
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');

    // Fetch user info
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axiosClent.get(`/users/${id}`)
                const user = res.data;
                setFormData({
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    role_id: user.role?.role_id || '',
                    service_id: user.service?.service_id || '',
                });
            } catch (err) {
                console.error(err);
                setErreur('Impossible de récupérer l’utilisateur');
            }
        };
        fetchUser();
    }, [id]);

    // Fetch roles & services
    useEffect(() => {
        axiosClent.get('/roles').then(res => setRoles(res.data));
        axiosClent.get('/services').then(res => setServices(res.data));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleConfirm = async (e) => {
        e.preventDefault();
        try {
            await axiosClent.post(`/users/${id}/confirm`, {
                role_id: formData.role_id,
                service_id: formData.service_id
            });

            setSucces("Utilisateur confirmé avec succès !");
            setErreur('');
            window.location.reload();
        } catch (err) {
            console.error(err);
            setErreur("Impossible de confirmer l'utilisateur");
            setSucces('');
        }
    };

    return (
        <>
            <Header />
            <div className="main-layout">
                {/* Sidebar on the left */}
                <Sidebare />

                {/* Main content on the right */}
                <div className="container">
                    <div className='container_header'>
                        <div className='container_header_right'>
                            <h1 className='container_title'>Confirmer un utilisateur</h1>
                            <p className='container_subtitle'>
                                Attribuez un rôle et un service avant la confirmation.
                            </p>
                            <span className="retour" onClick={handleRetour}>
                                <FaChevronLeft /> Retour
                            </span>
                        </div>
                    </div>

                    <div className="container_content">
                        <div className="container_formulaire">
                            <form onSubmit={handleConfirm}>
                                {erreur && <p className="form-error">{erreur}</p>}
                                {succes && <p className="form-success">{succes}</p>}

                                <div className="form-grid">
                                    <div className="form-item">
                                        <label>Prenom</label>
                                        <input type="text" value={formData.first_name} readOnly />
                                    </div>
                                    <div className="form-item">
                                        <label>Nom</label>
                                        <input type="text" value={formData.last_name} readOnly />
                                    </div>
                                    <div className="form-item">
                                        <label>Email</label>
                                        <input type="email" value={formData.email} readOnly />
                                    </div>
                                </div>

                                <div className="form-grid">
                                    <div className="form-item">
                                        <label>Rôle</label>
                                        <select
                                            name="role_id"
                                            value={formData.role_id}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Sélectionnez un rôle</option>
                                            {roles.map(r => (
                                                <option key={r.role_id} value={r.role_id}>
                                                    {r.role_label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Show service only if the selected role is Intervenant */}
                                    {roles.find(r => r.role_id === Number(formData.role_id))?.role_label === 'Intervenant' && (
                                        <div className="form-item">
                                            <label>Service</label>
                                            <select
                                                name="service_id"
                                                value={formData.service_id}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Sélectionnez un service</option>
                                                {services.map(s => (
                                                    <option key={s.service_id} value={s.service_id}>
                                                        {s.service_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    )}
                                </div>


                                <div className="form-button">
                                    <button type="submit" className="btn_submit">
                                        Confirmer
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ConfirmUser;
