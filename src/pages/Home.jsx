import React from 'react';
import { Navigate } from 'react-router';
import Activity from '../components/homelayout/Activity';

const Home = () => {
    return (
        <div>
            <Navigate to="/"></Navigate>
            <Activity></Activity>
        </div>
    );
};

export default Home;
