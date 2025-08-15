import { useState, useMemo } from 'react';

const useFiltragePagination = (data, maxRows = 5) => {
    const [selectedType, setSelectedType] = useState('');
    const [selectedValue, setSelectedValue] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    // Helper: get nested value from object using "a.b.c" path
    const getNestedValue = (obj, path) => {
        return path.split('.').reduce((acc, key) => acc?.[key], obj);
    };

    // Flatten object for deep search
    const flattenValues = (obj) => {
        let values = [];
        for (const key in obj) {
            const val = obj[key];
            if (val && typeof val === 'object' && !Array.isArray(val)) {
                values = values.concat(flattenValues(val));
            } else {
                values.push(val);
            }
        }
        return values;
    };

    const handleFilterChange = (type, value) => {
        console.log('TYPE:', type, 'VALUE:', value);
        if (type === 'first_name') {
            // Treat as search
            setSearchQuery(value);
            setSelectedType('');
            setSelectedValue('');
        } else {
            setSelectedType(type);
            setSelectedValue(value);
            setSearchQuery('');
        }
        setCurrentPage(1);
    };

    const filteredData = useMemo(() => {
        let filtered = data;

        // 1️⃣ Filter by dropdown selection
        if (selectedType && selectedValue) {
            filtered = filtered.filter(item => {
                let val = getNestedValue(item, selectedType);

                // Handle dates
                if (selectedType === 'created_at' || selectedType === 'last_login') {
                    val = val ? new Date(val).toLocaleString('fr-FR') : 'Jamais connecté';
                }

                return String(val).toLowerCase() === String(selectedValue).toLowerCase();
            });
        }

        // 2️⃣ Filter by search across all fields
        if (searchQuery.trim() !== '') {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(item =>
                flattenValues(item).some(val =>
                    String(val).toLowerCase().includes(query)
                )
            );
        }

        return filtered;
    }, [data, selectedType, selectedValue, searchQuery]);

    // Pagination
    const totalPages = Math.ceil(filteredData.length / maxRows);
    const lastIndex = currentPage * maxRows;
    const firstIndex = lastIndex - maxRows;
    const lignesAffichees = filteredData.slice(firstIndex, lastIndex);

    return {
        selectedType,
        selectedValue,
        searchQuery,
        handleFilterChange,
        currentPage,
        setCurrentPage,
        totalPages,
        lignesAffichees,
        filteredData,
        maxRows
    };
};

export default useFiltragePagination;
