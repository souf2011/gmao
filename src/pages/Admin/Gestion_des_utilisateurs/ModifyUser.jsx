import { FaChevronLeft } from "react-icons/fa";
import Header from '../../../components/Header';
import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import axiosClent from "../../../api/axiosClent";

function ModifyUser() {
    const handleRetour = () => {
        window.history.back();
    }

    const { id } = useParams();
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [roles, setRoles] = useState([]);
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        telephone: '',
        role_id: '',
        service_id: '',
        service_name: '',
        role:   '',
    });

    // Fetch user
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axiosClent.get(`/users/${id}`);
                const user = response.data;

                if (user) {
                    setFormData({
                        first_name: user.first_name || '',
                        last_name: user.last_name || '',
                        email: user.email || '',
                        telephone: user.telephone || '',
                        role_id: user.role?.role_id || '',
                        service_id: user.service?.service_id || '',
                        role:user.role?.role|| '',
                        service_name: user.service?.service_name || '',
                    });
                } else {
                    setErreur('Utilisateur non trouvé');
                }
            } catch (err) {
                setErreur("Erreur lors de la récupération de l'utilisateur");
                console.error(err);
            }
        };

        fetchUser();
    }, [id]);

    // Fetch roles
    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const res = await axiosClent.get("/roles");
                setRoles(res.data);
            } catch (err) {
                console.error("Erreur lors de la récupération des rôles", err);
            }
        };
        fetchRoles();
    }, []);

    // Fetch services
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const serv = await axiosClent.get("/services");
                setServices(serv.data);
            } catch (err) {
                console.error("Erreur lors de la récupération des services", err);
            }
        };
        fetchServices();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            first_name: formData.first_name,
            last_name: formData.last_name,
            email: formData.email,
            password: formData.password || undefined, // only if set
            role_id: Number(formData.role_id),
            service_id: Number(formData.service_id),
        };
        try {
            await axiosClent.put(`/users/${id}`, payload);
            setSucces('Utilisateur mis à jour avec succès!');
            setErreur('');
        } catch (err) {
            setErreur('Erreur lors de la mise à jour');
            setSucces('');
            console.error(err);
        }
    };
    const sortedServices = [
        services.find(s => String(s.service_id) === String(formData.service_id)),
        ...services.filter(s => String(s.service_id) !== String(formData.service_id))
    ].filter(Boolean); // remove undefined if any

// Sorted roles with current first, removing undefined
    const sortedRoles = [
        roles.find(r => String(r.role_id) === String(formData.role_id)),
        ...roles.filter(r => String(r.role_id) !== String(formData.role_id))
    ].filter(Boolean);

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
                                    <label htmlFor="first_name">Prenom</label>
                                    <input type="text" id="first_name" name="first_name" value={formData.first_name} onChange={handleChange} readOnly />
                                </div>
                                <div className="form-item">
                                    <label htmlFor="last_name">Nom</label>
                                    <input type="text" id="last_name" name="last_name" value={formData.last_name} onChange={handleChange} readOnly />
                                </div>
                                <div className="form-item">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} readOnly />
                                </div>
                            </div>

                            <div className="form-grid">
                                {/* Role */}
                                <div className="form-item">
                                    <label htmlFor="role">Rôle</label>
                                    <div className="form-item">
                                    <select  id="role_id"
                                             name="role_id"
                                             value={formData.role_id} // store just the ID in state
                                             onChange={handleChange}
                                             required>
                                        {sortedRoles.map(r => (
                                                <option key={String(r.role_id)} value={String(r.role_id)}>
                                                    {r.role}
                                                </option>
                                            ))}
                                    </select>
                                    </div>
                                </div>

                                {/* Service */}
                                <div className="form-item">
                                    <label htmlFor="service">Service</label>
                                    <select
                                        id="service_id"
                                        name="service_id"
                                        value={formData.service_id} // store just the ID in state
                                        onChange={handleChange}
                                        required
                                        >
                                        {sortedServices.map(r => (
                                            <option key={String(r.service_id)} value={String(r.service_id)}>
                                                {r.service_name}
                                            </option>
                                        ))}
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
