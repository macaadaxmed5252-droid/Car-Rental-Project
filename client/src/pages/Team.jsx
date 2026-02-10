import React, { useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Images
import muad from '../Components/images/muad.jpg';
import Hamdi from '../Components/images/xamdi.jpg';
import Ayan from '../Components/images/Ayan.jpg';
import Actor from '../Components/images/Actor.jpg';
import Chris from '../Components/images/Chris.jpg';
import Roshan from '../Components/images/Roshan.jpg';
// Components
import Banner from '../Components/Bodycomponents/Banner';
import Footer from '../Components/Bodycomponents/Footer';
import Navbar from '../Components/Navbarcomponents/Navbar';
import { UserContext } from '../Context/Clientcontext';
import Accountbar from '../Components/Navbarcomponents/Accountbar';
import LinearColor from '../Components/Bodycomponents/linearprogress';

export default function Team() {
    const members = [
        { name: " muad", role: "Web Developer", image: muad },
        { name: "Hamdi", role: "Business Owner", image: Hamdi },
        { name: "Ayan", role: "Photographer", image: Ayan },
        { name: "Actor", role: "Car Detailist", image: Actor },
        { name: "Chris", role: "Manager", image: Chris },
        { name: "Roshan", role: "Mechanic", image: Roshan }
    ];

    const { user } = useContext(UserContext);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loader"
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 flex items-center justify-center bg-white dark:bg-slate-950 z-50"
                    >
                        <div className="w-full max-w-xs px-6 text-center">
                            <LinearColor />
                            <p className="mt-4 text-slate-500 font-medium animate-pulse">Checking Team...</p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col min-h-screen"
                    >
                        {/* Navigation */}
                        <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
                            {!user ? <Navbar /> : <Accountbar />}
                        </header>

                        {/* Team Hero Section */}
                        <div className="pt-16 pb-8 text-center">
                            <motion.h1
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4"
                            >
                                Meet Our <span className="text-emerald-500">Expert</span> Team
                            </motion.h1>
                            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto px-4">
                                Waxaan nahay koox u heellan inay ku siiyaan adeegga ugu tayada sarreeya, annagoo adeegsanayna khibrad iyo aqoon durugsan.
                            </p>
                        </div>

                        {/* Members Grid */}
                        <main className="flex-grow container mx-auto px-4 py-12">
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                {members.map((member, index) => (
                                    <motion.div
                                        key={index}
                                        variants={cardVariants}
                                        whileHover={{ y: -10 }}
                                        className="group bg-white dark:bg-slate-900 overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-800"
                                    >
                                        <div className="relative overflow-hidden aspect-square">
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                                                <button className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                                    View Profile
                                                </button>
                                            </div>
                                        </div>

                                        <div className="p-6 text-center">
                                            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
                                                {member.name}
                                            </h2>
                                            <p className="text-emerald-500 font-semibold tracking-wide uppercase text-sm">
                                                {member.role}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </main>

                        <Banner />
                        <Footer />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}