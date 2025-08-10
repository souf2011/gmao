import { useState, useMemo } from 'react';

const FiltragePagination = (data, maxRows = 4) => {
    const [selectedType, setSelectedType] = useState('');
    const [selectedValue, setSelectedValue] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const handleFilterChange = (type, value) => {
        if (type === 'Nom') {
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

        // First filter based on selectedType and selectedValue
        if (selectedType && selectedValue) {
            filtered = filtered.filter(item => {
                const value = item[selectedType];

                // Special case: last_login is null or undefined
                if (!value && selectedType === 'last_login') {
                    return 'jamais connecté'.includes(selectedValue.toLowerCase());
                }

                // Handle date fields
                if (selectedType === 'created_at' || selectedType === 'last_login') {
                    const formatted = value
                        ? new Date(value).toLocaleString('fr-FR')
                        : 'jamais connecté';
                    return formatted.toLowerCase().includes(selectedValue.toLowerCase());
                }

                // Default case for other types
                return value?.toString().toLowerCase().includes(selectedValue.toLowerCase());
            });
        }

        // Then filter based on the search query
        if (searchQuery) {
            filtered = filtered.filter(item => {
                const query = searchQuery.toLowerCase();
                const formattedCreatedAt = item.created_at
                    ? new Date(item.created_at).toLocaleString('fr-FR')
                    : '';
                const formattedLastLogin = item.last_login
                    ? new Date(item.last_login).toLocaleString('fr-FR')
                    : 'jamais connecté';

                return (
                    item.name?.toLowerCase().includes(query) ||
                    item.email?.toLowerCase().includes(query) ||
                    item.role?.toLowerCase().includes(query) ||
                    formattedCreatedAt.toLowerCase().includes(query) ||
                    formattedLastLogin.toLowerCase().includes(query)
                );
            });
        }

        return filtered;
    }, [data, selectedType, selectedValue, searchQuery]);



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

export default FiltragePagination;
