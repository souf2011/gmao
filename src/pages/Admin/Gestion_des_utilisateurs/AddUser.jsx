import { FaChevronLeft } from "react-icons/fa";
import Header from '../../../components/Header';
import { useEffect, useState } from 'react';
import axiosClent from '../../../api/axiosClent';
import { useNavigate } from "react-router-dom";

function AddUser() {
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [etablissements, setEtablissements] = useState([]);
    const [roles, setRoles] = useState([]);
    const [services, setServices] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        phone: '',
        address: '',
        birthdate: '',   // <-- new field
        email: '',
        password: '',
        Confirmpassword: '',
        service_id: '',
        role_id: '',
        etablissement_id: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleRetour = () => window.history.back();

    // Fetch établissements
    useEffect(() => {
        const fetchEtablissements = async () => {
            try {
                const res = await axiosClent.get('/etablissements');
                setEtablissements(res.data);
            } catch (err) {
                console.error('Erreur fetch établissements:', err);
            }
        };
        fetchEtablissements();
    }, []);

    // Fetch roles
    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const res = await axiosClent.get('/roles');
                setRoles(res.data);
            } catch (err) {
                console.error('Erreur fetch roles:', err);
            }
        };
        fetchRoles();
    }, []);

    // Fetch services
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await axiosClent.get('/services');
                setServices(res.data);
            } catch (err) {
                console.error('Erreur fetch services:', err);
            }
        };
        fetchServices();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requiredFields = ['first_name','last_name','phone','email','password','Confirmpassword','role_id','service_id','etablissement_id','birthdate'];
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
            const trimmedData = {
                first_name: formData.first_name.trim(),
                last_name: formData.last_name.trim(),
                phone: formData.phone.trim(),
                address: formData.address.trim(),
                email: formData.email.trim(),
                password: formData.password.trim(),
                role_id: Number(formData.role_id),
                service_id: Number(formData.service_id),
                etablissement_id: Number(formData.etablissement_id),
                birthdate:new Date(formData.birthdate),
            };

            await axiosClent.post('/users', trimmedData);
            setSucces("Utilisateur ajouté avec succès !");
            setTimeout(() => {
                setSucces('');
                navigate('/admin');
            }, 1000);

            setFormData({
                first_name: '',
                last_name: '',
                phone: '',
                address: '',
                email: '',
                password: '',
                Confirmpassword: '',
                role_id: '',
                service_id: '',
                etablissement_id: '',
                birthdate:'',
            });
            setErreur('');
        } catch (error) {
            console.error(error);
            setErreur(error.response?.data?.message || "Erreur lors de l'ajout de l'utilisateur.");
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


                                <div className="form-item">
                                    <label>Nom</label>
                                    <input
                                        type="text"
                                        name="last_name"
                                        placeholder="Saisir le nom"
                                        value={formData.last_name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Prénom</label>
                                    <input
                                        type="text"
                                        name="first_name"
                                        placeholder="Saisir le prénom"
                                        value={formData.first_name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Téléphone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        placeholder="Saisir le numéro de téléphone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Adresse</label>
                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="Saisir l'adresse"
                                        value={formData.address}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="exemple@email.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-item">
                                    <label>Mot de passe</label>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Saisir un mot de passe"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        pattern=".{8,20}"
                                        onInvalid={(e) => e.target.setCustomValidity("Le mot de passe doit contenir entre 8 et 20 caractères.")}
                                        onInput={(e) => e.target.setCustomValidity("")}
                                    />

                                    <div className="form-item">
                                        <label>Confirmer le mot de passe</label>
                                        <input
                                            type="password"
                                            name="Confirmpassword"
                                            placeholder="Confirmer le mot de passe"
                                            value={formData.Confirmpassword}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-item">
                                     <label>Date de naissance</label>
                                     <input
                                        type="date"
                                        name="birthdate"
                                        placeholder="Sélectionner la date de naissance"
                                        value={formData.birthdate}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Rôle</label>
                                    <select
                                        name="role_id"
                                        value={formData.role_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Sélectionner un rôle</option>
                                        {roles.map(r => (
                                            <option key={r.role_id} value={r.role_id}>{r.role}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>



                            <div className="form-item">
                                <label>Établissement</label>
                                <select
                                    name="etablissement_id"
                                    value={formData.etablissement_id}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Sélectionner un établissement</option>
                                    {etablissements.map(e => (
                                        <option key={e.id} value={e.id}>{e.nom_etablissement}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-item">
                                <label>Service</label>
                                <select
                                    name="service_id"
                                    value={formData.service_id}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Sélectionner un service</option>
                                    {services.map(s => (
                                        <option key={s.service_id} value={s.service_id}>{s.service_name}</option>
                                    ))}
                                </select>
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
