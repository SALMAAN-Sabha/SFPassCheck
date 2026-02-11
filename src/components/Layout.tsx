import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import Background3D from './Background3D';

const Layout: React.FC = () => {
    return (
        <>
            <Background3D />
            <NavBar />
            <main className="main-content">
                <Outlet />
            </main>
        </>
    );
};

export default Layout;
