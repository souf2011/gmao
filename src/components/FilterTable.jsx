import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';

function FilterTable({ filterOptions, data, onFilterChange }) {
    const [selectedType, setSelectedType] = useState('');
    const [selectedValue, setSelectedValue] = useState('');
    const [searchValue, setSearchValue] = useState('');

    // Get unique values for dropdown filters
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
    const getNestedValue = (obj, path) => {
        return path.split('.').reduce((acc, key) => acc && acc[key], obj);
    };
    // Reset value when filter type changes
    useEffect(() => {
        setSelectedValue('');
    }, [selectedType]);

    // Whenever filters or search change, update parent
    useEffect(() => {
        let filtered = data;

        // 1️⃣ Filter by dropdown if selected
        if (selectedType && selectedValue) {
            filtered = filtered.filter(item => {
                let val = getNestedValue(item, selectedType);
                if (selectedType === 'last_login') {
                    val = val ? new Date(val).toLocaleString('fr-FR') : 'Jamais connecté';
                } else if (selectedType === 'created_at') {
                    val = val ? new Date(val).toLocaleString('fr-FR') : '';
                }
                return String(val) === String(selectedValue);
            });
        }
        function flattenValues(obj) {
            let values = [];

            for (const key in obj) {
                const val = obj[key];
                if (val && typeof val === 'object' && !Array.isArray(val)) {
                    // Recursively get values from nested object
                    values = values.concat(flattenValues(val));
                } else {
                    values.push(val);
                }
            }

            return values;
        }
        // 2️⃣ Filter by search across all columns
        // Apply deep search
        if (searchValue.trim() !== '') {
            const search = searchValue.toLowerCase();
            filtered = filtered.filter(item =>
                flattenValues(item).some(val =>
                    String(val).toLowerCase().includes(search)
                )
            );
        }

        onFilterChange(filtered); // Send filtered data to parent
    }, [selectedType, selectedValue, searchValue, data, onFilterChange]);

    // Handle search input
    const handleSearchChange = (e) => {
        setSearchValue(e.target.value);
    };

    return (
        <div className="filter_table">
            <div className="search">
                <input
                    type="text"
                    id="search"
                    name="search"
                    placeholder="Rechercher"
                    className="search_input"
                    value={searchValue}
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
