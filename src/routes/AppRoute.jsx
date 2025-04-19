import React from 'react'
import { Routes, Route } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/Admin/Dashboard';
import Equipements from '../pages/admin/Equipements/ListeEquipements';
import AjouterEquipement from '../pages/admin/Equipements/AjouterEquipement';
import Intervenants from '../pages/admin/Intervenants/ListeIntervenants';
import Interventions from '../pages/admin/Interventions/ListeInterventions';
import ListeCatégories from '../pages/Admin/Equipements/catégorie/ListeCatégories';
import AjouterCatégorie from '../pages/admin/equipements/catégorie/AjouterCatégorie';
// ------------------utilisateur routes ------------>
// import UserLayout from '../layouts/UserLayout';
// import Home from '../pages/user/Home';
// import EquipementsList from '../pages/user/EquipementsList';
// import DemandeIntervention from '../pages/user/DemandeIntervention';

// ------------------autres routes ------------>
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';
<<<<<<< HEAD
import AjouterIntervenant from '../pages/Admin/Intervenants/AjouterIntervenant';
import ProfileIntervenant from '../pages/Admin/Intervenants/ProfileIntervenant';
=======
>>>>>>> origin/categories-liste-ajout

function AppRoute() {
    return (
        <Routes>
            {/* ------------------Partie Routes de admin------------------- */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="equipements" element={<Equipements />} />
                <Route path="equipements/AjouterEquipement" element={<AjouterEquipement />} />
                <Route path="equipements/catégorie/ListeCatégories" element={<ListeCatégories />} />
                <Route path="equipements/catégorie/AjouterCatégorie" element={<AjouterCatégorie />} />
                <Route path="interventions" element={<Interventions />} />

                {/* ------------------Intervenant------------------ */}
                <Route path="intervenants" element={<Intervenants />} />
<<<<<<< HEAD
                <Route path="intervenants/AjouterIntervenant" element={<AjouterIntervenant />} />
                <Route path="intervenants/Intervenant/:id" element={<ProfileIntervenant />} />

=======
>>>>>>> origin/categories-liste-ajout
            </Route>


            {/* ------------------Partie Routes de utilisateur------------------- */}

            {/* <Route path="/" element={<UserLayout />}>
                <Route index element={<Home />} />
                <Route path="equipements" element={<EquipementsList />} />
                <Route path="demande-intervention" element={<DemandeIntervention />} />
            </Route> */}


            {/* ------------------Partie Routes de Autres------------------- */}
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AppRoute
