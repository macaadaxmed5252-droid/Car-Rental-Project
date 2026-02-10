import React, { useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AboutSection from '../Components/Bodycomponents/aboutsection';
import Cards from '../Components/Bodycomponents/cards';
import Banner from '../Components/Bodycomponents/Banner';
import Footer from "../Components/Bodycomponents/Footer";
import Navbar from '../Components/Navbarcomponents/Navbar';
import { UserContext } from '../Context/Clientcontext';
import Accountbar from '../Components/Navbarcomponents/Accountbar';
import LinearColor from '../Components/Bodycomponents/linearprogress';

// Animation Settings
const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
        opacity: 1, 
        y: 0,
        transition: {
            duration: 0.8,
            staggerChildren: 0.3 // Mid mid ayay qaybaha boggu u soo bixi doonaan
        }
    },
    exit: { opacity: 0, y: -20 }
};

const childVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function About() {
    const { user } = useContext(UserContext);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950">
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 flex flex-col items-center justify-center z-50"
                    >
                        <div className="w-64">
                            <LinearColor />
                            <motion.p 
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="text-center mt-4 text-sm font-medium text-slate-500 uppercase tracking-widest"
                            >
                                Soo bandhigayo...
                            </motion.p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        variants={pageVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                    >
                        {/* 1. Header Transition */}
                        <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-slate-950/80 border-b border-slate-100 dark:border-slate-800">
                            {!user ? <Navbar /> : <Accountbar />}
                        </header>

                        <main>
                            {/* 2. About Section Animation */}
                            <motion.section variants={childVariants} className="hover:scale-[1.01] transition-transform duration-500">
                                <AboutSection />
                            </motion.section>
                            
                            {/* 3. Cards - Staggered Effect */}
                            <motion.section 
                                variants={childVariants}
                                className="container mx-auto px-4 py-20"
                            >
                                <div className="text-center mb-12">
                                    <h2 className="text-3xl font-bold dark:text-white">Our Services</h2>
                                    <div className="h-1 w-20 bg-emerald-500 mx-auto mt-2 rounded-full" />
                                </div>
                                <Cards />
                            </motion.section>

                            {/* 4. Banner Slide-in */}
                            <motion.section 
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <Banner />
                            </motion.section>
                        </main>

                        <Footer />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}