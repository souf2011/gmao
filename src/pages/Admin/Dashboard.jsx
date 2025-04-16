import React from 'react'
import Header from '../../components/Header';
import { TfiBarChart } from "react-icons/tfi";


function Dashboard() {
  return (
    <>
      <Header />
      <div className='container'>

        <div className='container_header'>
          <div className='container_header_right'>
            <h1 className='container_title'>Dashboard</h1>
            <p className='container_subtitle'>Bienvenue sur votre tableau de bord</p>
          </div>
          <div className='container_header_left'>
            <div className="select_filter">
              <select >
                <option>Aujourd'hui</option>
                <option>Hier</option>
                <option>Les 7 derniers jours</option>
                <option>Les 30 derniers jours</option>
                <option>Ce mois-ci</option>
                <option>Le mois dernier</option>
              </select>
            </div>

          </div>
        </div>

        <div className="container_content">
          <div className="cards">
            <div className="card">
              <div className="card_header">
                <span className="card_icon"><TfiBarChart /></span>
                <h2 className="card_title">Total Interventions</h2>
              </div>
              <p className="card_value">53 Intervention</p>
              <p className="card_change en_attente">en attente</p>
            </div>
            <div className="card">
              <div className="card_header">
                <span className="card_icon"><TfiBarChart /></span>
                <h2 className="card_title">Total Interventions</h2>
              </div>
              <p className="card_value">53 Intervention</p>
              <p className="card_change en_attente">en attente</p>
            </div>
            <div className="card">
              <div className="card_header">
                <span className="card_icon"><TfiBarChart /></span>
                <h2 className="card_title">Total Interventions</h2>
              </div>
              <p className="card_value">53 Intervention</p>
              <p className="card_change en_attente">en attente</p>
            </div>
            <div className="card">
              <div className="card_header">
                <span className="card_icon"><TfiBarChart /></span>
                <h2 className="card_title">Total Interventions</h2>
              </div>
              <p className="card_value">53 Intervention</p>
              <p className="card_change en_attente">en attente</p>
            </div>
            
          </div>

        </div>



      </div>

    </>
  )
}

export default Dashboard
