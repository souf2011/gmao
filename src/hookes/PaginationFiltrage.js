import { useState, useMemo } from "react";

function useFiltragePagination(data, filtersInit = {}, rowsPerPage = 5) {
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState(filtersInit);

    const handleFilterChange = (newFilter) => {
        setFilters(newFilter);
        setCurrentPage(1); // reset pagination on filter change
    };

    // Flatten all object values recursively
    const flattenValues = (obj) => {
        if (obj === null || obj === undefined) return [];
        if (obj instanceof Date) return [obj];
        if (typeof obj !== "object") return [obj];
        return Object.values(obj).flatMap(val => flattenValues(val));
    };

    // Convert date to YYYY-MM-DD format
    const formatDate = (date) => {
        const d = new Date(date);
        if (isNaN(d)) return null;
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
    };

    const filteredData = useMemo(() => {
        if (!data) return [];
        if (!filters || Object.keys(filters).length === 0) return data;

        return data.filter(item => {
            return Object.keys(filters).every(key => {
                const filterVal = filters[key]?.toString().toLowerCase();
                if (!filterVal) return true;

                const allValues = flattenValues(item);

                return allValues.some(v => {
                    if (v === null || v === undefined) return false;

                    // 🔹 Gestion des nombres
                    if (typeof v === "number") {
                        return v.toString().includes(filterVal);
                    }

                    // 🔹 Gestion des dates
                    if (typeof v === "string" || v instanceof Date) {
                        const d = new Date(v);
                        if (!isNaN(d)) {
                            const formatted = formatDate(d);
                            // Match YYYY-MM-DD ou YYYY/MM/DD
                            return (
                                formatted === filterVal ||
                                formatted.replace(/-/g, "/") === filterVal
                            );
                        }
                    }

                    // 🔹 Gestion du texte
                    return v.toString().toLowerCase().includes(filterVal);
                });
            });
        });
    }, [data, filters]);

    const maxRows = rowsPerPage;
    const totalPages = Math.ceil(filteredData.length / maxRows);

    const lignesAffichees = useMemo(() => {
        const start = (currentPage - 1) * maxRows;
        return filteredData.slice(start, start + maxRows);
    }, [filteredData, currentPage, maxRows]);

    return {
        handleFilterChange,
        currentPage,
        setCurrentPage,
        totalPages,
        lignesAffichees,
        filteredData,
        maxRows,
    };
}

export default useFiltragePagination;
