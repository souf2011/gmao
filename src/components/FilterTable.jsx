import React, { useState, useEffect } from "react";
import '../styles/FiltreTable.css';
// FilterTable.jsx

function FilterTable({ onFilterChange }) {
    const [search, setSearch] = useState("");

    const handleChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        // 🔹 on envoie toujours un objet { search: ... } au parent
        onFilterChange({ search: value });
    };

    return (
        <div style={{ marginBottom: "1rem" }}>
            <input
                type="text"
                value={search}
                onChange={handleChange}
                placeholder="Rechercher..."
                style={{
                    padding: "8px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    width: "250px",
                }}
            />
        </div>
    );
}

export default FilterTable;

