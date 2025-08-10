import { FaChevronLeft } from "react-icons/fa";
import Header from "../../../components/Header";
import { IoImageOutline } from "react-icons/io5";
import { useState, useEffect } from "react";
import axiosClent from '../../../api/axiosClent';
function DemandeIntervention() {
  const [formData, setFormData] = useState({
    equipement: "",
    descriptionPanne: "",
    emplacement: "",
    type: "",
    priorite: "",
    demandeur: "",
    responsable: "",
    file: null,
  });
  const [responsables, setResponsables] = useState([]);

  useEffect(() => {
    const fetchResponsables = async () => {
      try {
        const response = await axiosClent.get('/users?role=intervenant'); // adapte l’URL à ton API
        setResponsables(response.data);
      } catch (err) {
        console.error("Erreur chargement responsables :", err);
      }
    };

    fetchResponsables();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    console.log('handleSubmit appelé');
    e.preventDefault(); // empêche le rechargement de la page

    const data = new FormData(); // pour envoyer les données multipart/form-data
    data.append('equipement', formData.equipement);
    data.append('description', formData.descriptionPanne);
    data.append('emplacement', formData.emplacement);
    data.append('type', formData.type);
    data.append('priorite', formData.priorite);
    data.append('demandeur', formData.demandeur);
    data.append('intervenant_id', formData.responsable);

    if (formData.file) {
      data.append('file', formData.file);
    }

    try {
      await axiosClent.post('/intervention', data);
      alert('Intervention enregistrée avec succès');
      // reset du formulaire possible ici si tu veux
    } catch (error) {
      console.error("Erreur d'enregistrement :", error);
    }
  };


  const Retour = () => {
    window.history.back();
  };

  return (
    <>
      <Header />
      <div className="container">
        <div className="container_header">
          <div className="container_header_right">
            <h1 className="container_title">Demande d'Intervention</h1>
            <p className="container_subtitle">
              Complétez le formulaire pour demander une intervention au système SGTM.
            </p>
            <span className="retour" onClick={Retour}>
              <FaChevronLeft /> retour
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
                    id="equipement"
                    name="equipement"
                    value={formData.equipement}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionner l'Equipement</option>
                    <option value="equipement1">61335 - American terex HC 210</option>
                    <option value="equipement2">Equipement 2</option>
                  </select>
                </div>

                <div className="form-item">
                  <label htmlFor="descriptionPanne">Description Panne</label>
                  <input
                    type="text"
                    id="descriptionPanne"
                    name="descriptionPanne"
                    placeholder="Saisir Description Panne"
                    value={formData.descriptionPanne}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-item">
                  <label htmlFor="emplacement">Emplacement</label>
                  <select
                    id="emplacement"
                    name="emplacement"
                    value={formData.emplacement}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionner Emplacement</option>
                    <option value="emplacement1">Viaduc Sakia El Hamra / Travaux pieux & palplanches</option>
                    <option value="emplacement2">Emplacement 2</option>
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
                  <label htmlFor="responsable">Responsable</label>
                <select
                    id="responsable"
                    name="responsable"
                    value={formData.responsable}
                    onChange={handleChange}
                    required
                >
                  <option value="">Sélectionner un responsable</option>
                  {responsables.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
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
                    style={{ display: 'none' }}
                    onChange={handleChange}
                  />
                  <label htmlFor="file" className="label_image">
                    <div className="input_image">
                      <span>File de Intervention (optionnel)</span>
                      <span><IoImageOutline /></span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="form-button">
                <button type="submit" className="btn_submit" >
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