import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CarCard from './Reactcard';

export default function Carmodel() {
    const [cars, setCars] = useState([]);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const { data } = await axios.get('/api/cars');
                setCars(data);
            } catch (error) {
                console.error("Error fetching cars:", error);
                // Fallback to empty or handled in UI
            }
        };
        fetchCars();
    }, []);

    return (
        <>
            <div className="container mx-auto md:p-6 mb-16">
                <div className="grid lg:grid-cols-3 gap-8 px-16">
                    {cars.map((car, index) => (
                        <div key={car._id || index} className="">
                            <CarCard image={car.image} name={car.name} model={car.model} rent={car.rent} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}