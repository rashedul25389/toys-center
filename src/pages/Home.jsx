import React from 'react';
import { Helmet } from 'react-helmet-async';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Activity from '../components/homelayout/Activity';
import Slider from '../components/homelayout/Slider';
import PopularToys from '../components/homelayout/PopularToys';
import UpdateToys from '../components/homelayout/UpdateToys';
import Support from './Support';
import Offers from '../components/homelayout/Offers';

const Home = () => {
    const sectionAnimation = {
        initial: { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.6, ease: 'easeOut' },
    };

    return (
        <div>
            <Helmet>
                <title>Home | Toy Center</title>
            </Helmet>

            <motion.div {...sectionAnimation}>
                <Slider />
            </motion.div>

            <motion.div {...sectionAnimation}>
                <PopularToys />
            </motion.div>

            <motion.div {...sectionAnimation}>
                <Activity />
            </motion.div>

            <motion.div {...sectionAnimation}>
                <Offers />
            </motion.div>

            <motion.div {...sectionAnimation}>
                <Support />
            </motion.div>

            <motion.div {...sectionAnimation}>
                <UpdateToys />
            </motion.div>
        </div>
    );
};

export default Home;
