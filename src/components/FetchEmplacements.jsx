import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Select from 'react-select';

function FetchEmplacements({ formData, handleChange }) {
    const [emplacements, setEmplacements] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const optionsEmplacement = emplacements.map(emp => ({
        value: emp.id,
        label: emp.name
    }));

    // --------------------fetch Data--------------------->
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:3000/Emplacement');
                setEmplacements(response.data);
            } catch (err) {
                console.error('Erreur lors de la requête :', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);
    // --------------------end Data--------------------->
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="form-item">
            <label htmlFor="Emplacement">Emplacement<span>*</span></label>

            <Select className='searchSelect'
                id="Emplacement"
                name="Emplacement"
                options={optionsEmplacement}
                value={optionsEmplacement.find(option => option.value === formData.Emplacement  || '')}
                onChange={(selectedOption) =>
                    handleChange({ target: { name: 'Emplacement', value: selectedOption.value } })
                }
                placeholder="Choisissez Emplacement"

            />
        </div>
    );
}

export default FetchEmplacements;

