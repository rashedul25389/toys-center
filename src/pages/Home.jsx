import React from 'react';
import { Navigate } from 'react-router';
import Activity from '../components/homelayout/Activity';
import Slider from '../components/homelayout/Slider';
import AllToys from './AllToys';
import PopularToys from '../components/homelayout/PopularToys';

const Home = () => {
    return (
        <div>
            <Navigate to="/"></Navigate>
            <Slider></Slider>
            <PopularToys></PopularToys>
            <Activity></Activity>
        </div>
    );
};

export default Home;
