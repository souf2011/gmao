import React, { useState, useEffect, useRef } from "react";
import Header from "../../../components/Header";
import { FaChevronLeft } from "react-icons/fa";
import axiosClent from "../../../Api/AxiosClent";
import { Bar, Pie, Line } from "react-chartjs-2";
import '../../../styles/Rapport.css';
import ExportButtons from "../../../components/ExportButtons.jsx";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    LineElement,
    PointElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    LineElement,
    PointElement,
    Tooltip,
    Legend
);

function Rapports() {
    const [interventions, setInterventions] = useState([]);
    const [equipments, setEquipments] = useState([]);
    const [intervenants, setIntervenants] = useState([]);
    const [loading, setLoading] = useState(true);

    const reportRef = useRef(); // 👈 ref for the report section

    const Retour = () => window.history.back();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const interRes = await axiosClent.get("/interventions");
                setInterventions(interRes.data);

                const equipRes = await axiosClent.get("/equipements");
                setEquipments(equipRes.data);

                const intervRes = await axiosClent.get("/users-intervenants");
                setIntervenants(intervRes.data.users);
            } catch (err) {
                console.error("Erreur lors de la requête :", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // ---------- DATA PREPARATION ----------
    const totalInterventions = interventions.length;
    const completed = interventions.filter(i => i.etat === "terminé").length;
    const inProgress = interventions.filter(i => i.etat === "en cours").length;

    const statusData = {
        labels: ["terminé", "en cours"],
        datasets: [{ label: "Interventions", data: [completed, inProgress], backgroundColor: ["#4caf50", "#ff9800"] }]
    };

    const equipmentCount = {};
    interventions.forEach(i => {
        const name = i.equipement?.Equipement || "Non défini";
        equipmentCount[name] = (equipmentCount[name] || 0) + 1;
    });
    const equipmentData = {
        labels: Object.keys(equipmentCount),
        datasets: [{ label: "Interventions par équipement", data: Object.values(equipmentCount), backgroundColor: "#2196f3" }]
    };

    const interventionsPerUser = {};
    interventions.forEach(i => {
        const name = i.intervenant
            ? `${i.intervenant.first_name} ${i.intervenant.last_name}`
            : "Non assigné";
        interventionsPerUser[name] = (interventionsPerUser[name] || 0) + 1;
    });
    const intervenantData = {
        labels: Object.keys(interventionsPerUser),
        datasets: [{ label: "Interventions par intervenant", data: Object.values(interventionsPerUser), backgroundColor: "#673ab7" }]
    };

    const priorityCount = {};
    interventions.forEach(i => {
        const prio = i.priorite || "Non défini";
        priorityCount[prio] = (priorityCount[prio] || 0) + 1;
    });
    const priorityData = {
        labels: Object.keys(priorityCount),
        datasets: [{ label: "Interventions par priorité", data: Object.values(priorityCount), backgroundColor: ["#f44336", "#ffeb3b", "#4caf50"] }]
    };

    const interventionsByDate = {};
    interventions.forEach(i => {
        if (!i.created_at) return;
        const date = new Date(i.created_at).toLocaleDateString();
        interventionsByDate[date] = (interventionsByDate[date] || 0) + 1;
    });
    const overTimeData = {
        labels: Object.keys(interventionsByDate).sort((a, b) => new Date(a) - new Date(b)),
        datasets: [{ label: "Interventions par jour", data: Object.values(interventionsByDate), fill: false, borderColor: "#2196f3", tension: 0.1 }]
    };

    // ---------- EXPORT REPORT ----------
    const exportReportAsPDF = async () => {
        const reportElement = reportRef.current;
        const canvas = await html2canvas(reportElement, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");

        const imgWidth = 190;
        const pageHeight = pdf.internal.pageSize.height;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let heightLeft = imgHeight;
        let position = 10;

        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save("Rapport_GMAO.pdf");
    };

    return (
        <>
            <Header />

            <div className="rapport-controls">
                <button className="export-report-btn" onClick={exportReportAsPDF}>
                    📄 Exporter le Rapport PDF
                </button>
            </div>

            <div className="container_header_cat">
                <div className="container_header_right">
                    <h1 className="container_title">Rapports</h1>
                    <span className="retour" onClick={Retour}>
            <FaChevronLeft /> retour
          </span>
                </div>
            </div>

            <div ref={reportRef}>
                {/* Summary Cards */}
                <div className="summary_cards">
                    <div className="card"><h3>Total Interventions</h3><p>{totalInterventions}</p></div>
                    <div className="card"><h3>Terminées</h3><p>{completed}</p></div>
                    <div className="card"><h3>En cours</h3><p>{inProgress}</p></div>
                    <div className="card"><h3>Équipements</h3><p>{equipments.length}</p></div>
                    <div className="card"><h3>Intervenants</h3><p>{intervenants.length}</p></div>
                </div>

                {/* Charts */}
                <div className="charts_section">
                    <div className="chart"><Pie data={statusData} /></div>
                    <div className="chart"><Bar data={equipmentData} /></div>
                    <div className="chart"><Bar data={intervenantData} /></div>
                    <div className="chart"><Pie data={priorityData} /></div>
                    <div className="chart"><Line data={overTimeData} /></div>
                </div>
            </div>
        </>
    );
}

export default Rapports;
