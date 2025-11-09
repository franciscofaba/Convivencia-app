import React, { useState } from 'react';
import Sidebar from '../components/Sidebar/Sidebar';
import styles from './Layout.module.css';
import {  Routes, Route } from "react-router";
import Consultas from '../pages/consultas/Consultas';
import Biblioteca from '../pages/biblioteca/Biblioteca';
import Casos from '../pages/casos/Casos';

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className={styles.layout}>
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />
   
        <Routes>
          <Route path="/" element={<Consultas></Consultas>} />
          <Route path="/casos" element={<Casos></Casos>} />
          <Route path="/biblioteca" element={<Biblioteca></Biblioteca>} />
        </Routes>

    </div>
  );
};

export default Layout;