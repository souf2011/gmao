import React, {useEffect, useState} from 'react';
import { FaChevronLeft, FaPlus } from 'react-icons/fa6';
import Header from '../../../../components/Header';
import axiosClent from "../../../../Api/AxiosClent.js";

function AjouterDemandeApprovisionnement() {
    const [intervenant,setIntervenant]=useState([])
    const [formData, setFormData] = useState({
        intervenant_id:'',
        qte: '',
        unite: '',
        reference: '',
        designation: '',
        numeroDA: '',
        statut: 'en cours',
        bc: '',
    });
    const handleRetour = () => {
        window.history.back();
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value, // keep as string for inputs and select
        }));
    };
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClent.get('/users-intervenants');
                setIntervenant(response.data.users);
            } catch (err) {
                console.error('Erreur lors de la requête :', err);
            }
        };

        fetchData();
    }, []);
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Convert integers only here before sending
        const payload = {
            ...formData,
            intervenant_id: Number(formData.intervenant_id),
            qte: Number(formData.qte),
        };

        try {
            console.log('Submitting payload:', payload);
            await axiosClent.post("/aprovisionements", payload);
            alert("Demande enregistrée avec succès ✅");
            window.history.back();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error.response?.data);
            alert("Échec de l'enregistrement ❌");
        }
    };
    return (
        <>
            <Header />
            <div className="container_header_cat">
                <div className="container_header_right">
                    <h1 className="container_title">Ajouter un demande d'approvisionnement</h1>
                    <p className="container_subtitle">
                        complétez le formulaire pour ajouter un demande d'approvisonnement d'un intervention
                    </p>
                    <span className="retour" onClick={handleRetour}>   <FaChevronLeft /> retour</span>


                </div>

            </div>

            <form className="form_container" onSubmit={handleSubmit}>
                <table className="form_table">
                    <thead>
                        <tr>
                            <th>N° D.A</th>
                            <th>UNITÉ</th>
                            <th>INTERVENANT</th>
                            <th>RÉFÉRENCE</th>
                            <th>DÉSIGNATION</th>
                            <th>QTE</th>
                            <th>BC</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <input
                                    type="text"
                                    name="numeroDA"
                                    placeholder="N°D.A"
                                    value={formData.numeroDA}
                                    onChange={handleChange}
                                    className="input_field"
                                />
                            </td>
                            <td>
                                <input
                                    type="text"
                                    name="unite"
                                    placeholder="UNITÉ"
                                    value={formData.unite}
                                    onChange={handleChange}
                                    className="input_field"
                                />
                            </td>
                            <div className="form-item">
                                <select
                                    id="intervenant_id"
                                    name="intervenant_id"
                                    value={formData.intervenant_id}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">Sélectionner un intervenant</option>
                                    {intervenant.map((i) => (
                                        <option key={i.user_id} value={i.user_id}>
                                            {i.last_name} {i.first_name}
                                        </option>
                                    ))}

                                </select>
                            </div>
                            <td>
                                <input
                                    type="text"
                                    name="reference"
                                    placeholder="RÉF"
                                    value={formData.reference}
                                    onChange={handleChange}
                                    className="input_field"
                                />
                            </td>
                            <td>
                                <input
                                    type="text"
                                    name="designation"
                                    placeholder="DÉSIGN"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    className="input_field"
                                />
                            </td>
                            <td>
                                <input
                                    type="text"
                                    name="qte"
                                    placeholder="QTE"
                                    value={formData.qte}
                                    onChange={handleChange}
                                    className="input_field"
                                />
                            </td>
                            <td>
                                <input
                                    type="text"
                                    name="bc"
                                    placeholder="BC"
                                    value={formData.bc}
                                    onChange={handleChange}
                                    className="input_field"
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div className="form_buttons">
                    <button type="submit" className="btn_enregistrer">
                        Enregistrer Demande
                    </button>
                </div>
            </form>
        </>
    );
}

export default AjouterDemandeApprovisionnement;  