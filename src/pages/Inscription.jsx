import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import logo from "../assets/images/logo.png";
import axiosClent from "../Api/AxiosClent";

function Inscription() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        address: "",
        birthdate: "",
        img: null,
        role: "",
    });

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, files, type } = e.target;

        if (type === "file") {
            setForm({ ...form, img: files[0] });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (form.password !== form.confirmPassword) {
            setError("Les mots de passe ne correspondent pas.");
            return;
        }

        if (form.password.length < 8) {
            setError("Le mot de passe doit contenir au moins 8 caractères.");
            return;
        }

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('email', form.email);
        formData.append('password', form.password);
        formData.append('password_confirmation', form.confirmPassword); // this is required
        formData.append('phone', form.phone);
        formData.append('address', form.address);
        formData.append('birthdate', form.birthdate);
        formData.append('role', form.role);
        formData.append('img', form.img); //



        setLoading(true);

        try {
            await axiosClent.post("/register", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Accept: "application/json",
                },
            });

            navigate("/login");
        } catch (error) {
            if (error.response?.status === 422) {
                const errors = error.response.data.errors;
                const errorMessages = Object.values(errors).flat().join(" ");
                setError(errorMessages);
            } else {
                setError("Échec de l'inscription. Veuillez vérifier les informations.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <img src={logo} alt="SGTM Logo" className="logo" />
                <h2 className="login-subtitle">Créer un compte</h2>
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="form-fields">
                        <div className="form-field">
                            <input
                                type="text"
                                name="name"
                                className="field-input"
                                placeholder="Nom complet"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-field">
                            <input
                                type="email"
                                name="email"
                                className="field-input"
                                placeholder="Email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-field">
                            <input
                                type="password"
                                name="password"
                                className="field-input"
                                placeholder="Mot de passe"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-field">
                            <input
                                type="password"
                                name="confirmPassword"
                                className="field-input"
                                placeholder="Confirmez le mot de passe"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-field">
                            <select
                                name="role"
                                className="field-input"
                                value={form.role}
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
                        <div className="form-field">
                            <input
                                type="tel"
                                name="phone"
                                className="field-input"
                                placeholder="Téléphone"
                                value={form.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-field">
                            <input
                                type="text"
                                name="address"
                                className="field-input"
                                placeholder="Adresse"
                                value={form.address}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-field">
                            <input
                                type="date"
                                name="birthdate"
                                className="field-input"
                                value={form.birthdate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-field">
                            <input
                                type="file"
                                name="img"
                                className="field-input"
                                accept="image/*"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? "Enregistrement..." : "S'inscrire"}
                    </button>
                </form>

                <div className="forgot-password">
                    <p>Vous avez déjà un compte ?</p>
                    <a href="#" onClick={() => navigate("/login")}>
                        Se connecter
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Inscription;
