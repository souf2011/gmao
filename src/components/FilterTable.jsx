import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';

function FilterTable({ filterOptions, data, onFilterChange }) {
    const [selectedType, setSelectedType] = useState('');
    const [selectedValue, setSelectedValue] = useState('');

    const getUniqueValues = (key) => {
        const values = data.map(item => {
            if (key === 'last_login') {
                return item[key] ? new Date(item[key]).toLocaleString('fr-FR') : 'Jamais connecté';
            } else if (key === 'created_at') {
                return item[key] ? new Date(item[key]).toLocaleString('fr-FR') : '';
            } else {
                return item[key] ?? '';
            }
        });

        return [...new Set(values)];
    };

    useEffect(() => {
        setSelectedValue('');
        onFilterChange('', '');
    }, [selectedType]);

    useEffect(() => {
        if (selectedType && selectedValue) {
            onFilterChange(selectedType, selectedValue);
        }
    }, [selectedValue]);

    const handleSearchChange = (e) => {
        const searchValue = e.target.value;
        if (searchValue.trim() === '') {
            onFilterChange('', '');
        } else {
            onFilterChange('Nom', searchValue);
        }
    };

    return (
        <div className="filter_table">
            <div className="search">
                <input
                    type="text"
                    id="search"
                    name="search"
                    placeholder="Rechercher "
                    className="search_input"
                    onChange={handleSearchChange}
                />
                <label htmlFor="search" className="search_label">
                    <FaSearch className="search_icon" />
                </label>
            </div>

            <div className="select_filter_table">
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                    <option value="">Type Filtrage</option>
                    {filterOptions.map((option, index) => (
                        <option key={index} value={option.value}>{option.label}</option>
                    ))}
                </select>
            </div>
            <div className="select_filter_table">
                <select
                    value={selectedValue}
                    onChange={(e) => setSelectedValue(e.target.value)}
                    disabled={!selectedType}
                >
                    <option value="">Choisir valeur</option>
                    {selectedType && getUniqueValues(selectedType).map((val, index) => (
                        <option key={index} value={val}>{val}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default FilterTable;
