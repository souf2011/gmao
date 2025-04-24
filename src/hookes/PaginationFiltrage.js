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

        if (selectedType && selectedValue) {
            filtered = filtered.filter(item =>
                item[selectedType]?.toString().toLowerCase() === selectedValue.toLowerCase()
            );
        }

        if (searchQuery) {
            filtered = filtered.filter(item =>
                Object.values(item).some(val =>
                    val?.toString().toLowerCase().includes(searchQuery.toLowerCase())
                )
            );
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
