import { FaChevronLeft } from "react-icons/fa";
import Header from "../../../components/Header";
import { IoImageOutline } from "react-icons/io5";
import { useState, useEffect } from "react";
import axiosClent from '../../../api/axiosClent';

function DemandeIntervention() {
  const [formData, setFormData] = useState({
    equipement_id: "",
    description: "",
    emplacement_id: "",
    type: "",
    priorite: "",
    demandeur: "",
    intervenant_id:0,
     etat:"",
  });

  const [equipements, setEquipements] = useState([]);
  const [intervenant, setintervenant] = useState([]);
  const [emplacements, setEmplacements] = useState([]);

  // Fetch emplacements
  useEffect(() => {
    const fetchEmplacements = async () => {
      try {
        const response = await axiosClent.get("/emplacements");
        setEmplacements(response.data);
      } catch (err) {
        console.error("Erreur chargement des emplacements :", err);
      }
    };
    fetchEmplacements();
  }, []);

  // Fetch equipements
  useEffect(() => {
    const fetchEquipements = async () => {
      try {
        const response = await axiosClent.get("/equipements");
        setEquipements(response.data);
      } catch (err) {
        console.error("Erreur chargement équipements :", err);
      }
    };
    fetchEquipements();
  }, []);

  console.log(formData.intervenant_id)
  useEffect(() => {
    const fetchResponsables = async () => {
      try {
        const response = await axiosClent.get('/users-intervenants');
        // Vérifie si la réponse contient bien un tableau
        const usersArray = response.data?.users ?? [];
        setintervenant(usersArray);
      } catch (err) {
        console.error("Erreur chargement intervenants :", err);
      }
    };

    fetchResponsables();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "equipement_id" || name === "emplacement_id" || name === "intervenant_id") {
      setFormData(prev => ({ ...prev, [name]: value ? parseInt(value) : "" }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('equipement_id',parseInt(formData.equipement_id));
    data.append('description', formData.description);
    data.append('emplacement_id', parseInt(formData.emplacement_id));
    data.append('type', formData.type);
    data.append('priorite', formData.priorite);
    data.append('demandeur', formData.demandeur);
    data.append('intervenant_id',parseInt(formData.intervenant_id));
    data.append('etat', "en cours");

    try {
      await axiosClent.post('/interventions', data);
      alert('Intervention enregistrée avec succès');
      // Reset form
      setFormData({
        equipement_id: 0,
        description: "",
        emplacement_id:0,
        type: "",
        priorite: "",
        demandeur: "",
        intervenant_id:0,
        etat:"",
       });
    } catch (error) {
      console.log(error.response.data);
      console.error("Erreur d'enregistrement :", error);
    }
  };

  const Retour = () => window.history.back();

  return (
      <>
        <Header/>
        <div className="container">
          <div className="container_header">
            <div className="container_header_right">
              <h1 className="container_title">Demande d'Intervention</h1>
              <p className="container_subtitle">
                Complétez le formulaire pour demander une intervention au système SGTM.
              </p>
              <span className="retour" onClick={Retour}>
              <FaChevronLeft/> retour
            </span>
            </div>
          </div>

          <div className="container_content">
            <div className="container_formulaire">
              <form onSubmit={handleSubmit}>
                <div className="form-grid">

                  <div className="form-item">
                    <label htmlFor="equipement">Equipement</label>
                    <select
                        id="equipement_id"
                        name="equipement_id"
                        value={formData.equipement_id}
                        onChange={handleChange}
                        required
                    >
                      <option value="">Sélectionner l'Equipement</option>
                      {equipements.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.Equipement}
                          </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-item">
                    <label htmlFor="descriptionPanne">Description Panne</label>
                    <input
                        type="text"
                        id="description"
                        name="description"
                        placeholder="Saisir Description Panne"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                  </div>

                  <div className="form-item">
                    <label htmlFor="emplacement">Emplacement</label>
                    <select
                        id="emplacement_id"
                        name="emplacement_id"
                        value={formData.emplacement_id}
                        onChange={handleChange}
                        required
                    >
                      <option value="">Sélectionner Emplacement</option>
                      {emplacements.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.nom_emplacement}
                          </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-item">
                    <label htmlFor="type">Type</label>
                    <select
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                    >
                      <option value="">Sélectionner Type</option>
                      <option value="type1">Type 1</option>
                      <option value="type2">Type 2</option>
                    </select>
                  </div>

                  <div className="form-item">
                    <label htmlFor="priorite">Priorité</label>
                    <select
                        id="priorite"
                        name="priorite"
                        value={formData.priorite}
                        onChange={handleChange}
                        required
                    >
                      <option value="">Sélectionner la priorite</option>
                      <option value="haute">Haute</option>
                      <option value="moyenne">Moyenne</option>
                      <option value="basse">Basse</option>
                    </select>
                  </div>

                  <div className="form-item">
                    <label htmlFor="demandeur">Demandeur</label>
                    <input
                        type="text"
                        id="demandeur"
                        name="demandeur"
                        placeholder="Saisir Demandeur"
                        value={formData.demandeur}
                        onChange={handleChange}
                        required
                    />
                  </div>
                  <div className="form-item">
                      <label htmlFor="intervenant_id">Intervenant</label>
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
                              {i.first_name} {i.last_name}
                            </option>
                        ))}
                      </select>
                    </div>
                  <div className="form-item">
                    <label htmlFor="file">File de Intervention (optionnel)</label>
                    <input
                        type="file"
                        id="file"
                        name="file"
                        style={{display: 'none'}}
                        onChange={handleChange}
                    />
                    <label htmlFor="file" className="label_image">
                      <div className="input_image">
                        <span>File de Intervention (optionnel)</span>
                        <span><IoImageOutline/></span>
                      </div>
                    </label>
                  </div>

                </div>

                <div className="form-button">
                  <button type="submit" className="btn_submit">
                    Enregistrer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
  );
}

export default DemandeIntervention;
