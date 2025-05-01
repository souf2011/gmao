import React from 'react'
import { Routes, Route } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/Admin/Dashboard';
import Equipements from '../pages/admin/Equipements/ListeEquipements';
import AjouterEquipement from '../pages/admin/Equipements/AjouterEquipement';
import Intervenants from '../pages/Admin/Intervenants/ListeIntervenants';
import Interventions from '../pages/Admin/Interventions/ListeInterventions';
import ListeCatégories from '../pages/Admin/PlusOptions/catégorie/ListeCatégories';
import AjouterCatégorie from '../pages/admin/PlusOptions/catégorie/AjouterCatégorie';
import DétailCatégorie from '../pages/Admin/PlusOptions/catégorie/DétailCatégorie';
import ModifierCategorie from '../pages/Admin/PlusOptions/catégorie/ModifierCatégorie';
import DemandeIntervention from '../pages/Admin/Interventions/DemandeIntervention';


// ------------------utilisateur routes ------------>
// import UserLayout from '../layouts/UserLayout';
// import Home from '../pages/user/Home';
// import EquipementsList from '../pages/user/EquipementsList';
// import DemandeIntervention from '../pages/user/DemandeIntervention';

// ------------------autres routes ------------>
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';
import AjouterIntervenant from '../pages/Admin/Intervenants/AjouterIntervenant';
import ProfileIntervenant from '../pages/Admin/Intervenants/ProfileIntervenant';
import AjouterDemandeApprovisionnement from '../pages/Admin/Interventions/DemandeApprovisionnement/AjouterDemandeApprovisionnement';
import Test from '../pages/Test';
import Modifierintervenant from '../pages/Admin/Intervenants/Modifierintervenant';
import ModifierEquipement from '../pages/Admin/Equipements/ModifierEquipement';
import DetailEquipement from '../pages/Admin/Equipements/DetailEquipement';
import PlusDetails from '../pages/Admin/Equipements/PlusDetails';

function AppRoute() {
    return (
        <Routes>
            {/* ------------------Partie Routes de admin------------------- */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="equipements" element={<Equipements />} />
                <Route path="equipements/AjouterEquipement" element={<AjouterEquipement />} />
                <Route path="equipements/ModifierEquipement/:id" element={<ModifierEquipement />} />
                <Route path="equipements/DetailEquipement/:id" element={<DetailEquipement />} />
                <Route path="equipements/PlusDetails/:id" element={<PlusDetails />} />



                {/* ------------------PlusOptions------------------ */}
                <Route path="PlusOptions/catégorie/" element={<ListeCatégories />} />
                <Route path="PlusOptions/catégorie/AjouterCatégorie" element={<AjouterCatégorie />} />
                <Route path="PlusOptions/catégorie/:id" element={<DétailCatégorie />} />
                <Route path="PlusOptions/catégorie/Modifier/:id" element={<ModifierCategorie />} />
               

                {/* ------------------interventions------------------ */}
                <Route path="interventions" element={<Interventions />} />
                <Route path="interventions/DemandeIntervention" element={<DemandeIntervention />} />

                {/* ------------------Intervenant------------------ */}
                <Route path="intervenants" element={<Intervenants />} />
                <Route path="intervenants/AjouterIntervenant" element={<AjouterIntervenant />} />
                <Route path="intervenants/Modifierintervenant/:id" element={<Modifierintervenant />} />
                <Route path="intervenants/Intervenant/:id" element={<ProfileIntervenant />} />
                {/* <Route path="test" element={<AjouterDemandeApprovisionnement />} /> */}
            </Route >
            <Route path="test" element={<Test />} />



            {/* ------------------Partie Routes de utilisateur------------------- */}

            {/* <Route path="/" element={<UserLayout />}>
                <Route index element={<Home />} />
                <Route path="equipements" element={<EquipementsList />} />
                <Route path="demande-intervention" element={<DemandeIntervention />} />
            </Route> */}


            {/* ------------------Partie Routes de Autres------------------- */}
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
        </Routes >
    )
}

export default AppRoute
