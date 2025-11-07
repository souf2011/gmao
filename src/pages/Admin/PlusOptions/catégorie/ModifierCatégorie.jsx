import { FaChevronLeft, FaList } from "react-icons/fa";
import Header from "../../../../components/Header";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { IoImageOutline } from "react-icons/io5";
import { useState, useEffect } from "react";
import axiosClent from "../../../../Api/AxiosClent";

function ModifierCategorie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    image: null, // new uploaded file
  });
  const [imagePreview, setImagePreview] = useState(null); // old or new image preview

  const Retour = () => window.history.back();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosClent.get(`/categories/${id}`);
        const data = response.data;

        setFormData({
          nom: data.nom || '',
          description: data.description || '',
          image: null, // only new file
        });

        // Use full URL for old image
        if (data.image) {
          setImagePreview(data.image.startsWith('http') ? data.image : `${import.meta.env.VITE_API_URL}/storage/Categorie/${data.image}`);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération de la catégorie :", error);
        toast.error("Impossible de charger les données de la catégorie.");
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      const file = files[0];
      setFormData({ ...formData, [name]: file });

      // show preview of new uploaded image
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('nom', formData.nom);
      formDataToSend.append('description', formData.description);

      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }

      await axiosClent.post(`/categories/${id}?_method=PUT`, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success("Catégorie modifiée avec succès !");
      setTimeout(() => navigate('/admin/PlusOptions/catégorie/'), 2000);
    } catch (error) {
      console.error('Erreur lors de la modification :', error);
      toast.error("Erreur lors de la modification !");
    }
  };

  return (
      <>
        <Header />
        <div className='container'>
          <div className='container_header'>
            <div className='container_header_right'>
              <h1 className='container_title'>Modifier une Catégorie</h1>
              <p className='container_subtitle'>
                Complétez le formulaire pour modifier une catégorie existante dans le système SGTM.
              </p>
              <span className="retour" onClick={Retour}><FaChevronLeft /> retour</span>
            </div>
            <div className='container_header_left_cat'>
              <Link to="/admin/PlusOptions/catégorie/" className='btn_link_cat'>
                <span><FaList /></span> Liste des Catégories
              </Link>
            </div>
          </div>

          <div className="container_content">
            <div className="container_formulaire">
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="form-categorie">
                  <div className="form-grid">
                    <div className="form-item">
                      <label htmlFor="nom">Nom Catégorie<span>*</span></label>
                      <input
                          type="text"
                          id="nom"
                          name="nom"
                          placeholder="Saisir le nom de la catégorie"
                          value={formData.nom}
                          onChange={handleChange}
                          required
                      />
                    </div>

                    <div className="form-item">
                      <label htmlFor="image">Image (optionnel)</label>
                      <input
                          type="file"
                          id="image"
                          name="image"
                          style={{ display: 'none' }}
                          onChange={handleChange}
                      />
                      <label htmlFor="image" className="label_image">
                        <div className="input_image">
                          {imagePreview ? (
                              <img
                                  src={imagePreview}
                                  alt="Preview"
                                  style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                              />
                          ) : (
                              <>
                                <span>Choisir une image</span>
                                <span><IoImageOutline /></span>
                              </>
                          )}
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="form-item">
                    <label htmlFor="description">Commentaire</label>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="Saisir un commentaire..."
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                    />
                  </div>

                  <div className="form-button">
                    <button type="submit" className="btn_submit">
                      Enregistrer les modifications
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        <ToastContainer />
      </>
  );
}

export default ModifierCategorie;
