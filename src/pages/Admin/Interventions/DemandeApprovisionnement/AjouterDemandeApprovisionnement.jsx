import React, { useState } from 'react';
import axios from 'axios';

function AjouterDemandeApprovisionnement() {
    const [equipements, setEquipements] = useState([
        { nom: '', type: '', etat: '' }
    ]);

    const handleChange = (index, e) => {
        const updated = [...equipements];
        updated[index][e.target.name] = e.target.value;
        setEquipements(updated);
    };

    const addRow = () => {
        setEquipements([...equipements, { nom: '', type: '', etat: '' }]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/equipements', { equipements });
            alert('Données insérées !');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {equipements.map((eq, index) => (
                <div key={index}>
                    <input type="text" name="nom" placeholder="Nom" value={eq.nom} onChange={e => handleChange(index, e)} />
                    <input type="text" name="type" placeholder="Type" value={eq.type} onChange={e => handleChange(index, e)} />
                    <input type="text" name="etat" placeholder="État" value={eq.etat} onChange={e => handleChange(index, e)} />
                </div>
            ))}
            <button type="button" onClick={addRow}>+ Ajouter</button>
            <button type="submit">Envoyer</button>
        </form>
    );
}

export default AjouterDemandeApprovisionnement;

