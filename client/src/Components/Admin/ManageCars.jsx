import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManageCars() {
    const [cars, setCars] = useState([]);
    const [formData, setFormData] = useState({ name: '', model: '', rent: '', image: '' });
    const [isEditing, setIsEditing] = useState(null);

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            const { data } = await axios.get('/api/cars');
            setCars(data);
        } catch (e) {
            console.error(e);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await axios.put(`/api/cars/${isEditing}`, formData);
            } else {
                await axios.post('/api/cars', formData);
            }
            setFormData({ name: '', model: '', rent: '', image: '' });
            setIsEditing(null);
            fetchCars();
        } catch (e) {
            console.error(e);
        }
    };

    const handleEdit = (car) => {
        setFormData({ name: car.name, model: car.model, rent: car.rent, image: car.image });
        setIsEditing(car._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this car?")) {
            try {
                await axios.delete(`/api/cars/${id}`);
                fetchCars();
            } catch (e) {
                console.error(e);
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Manage Cars</h1>

            {/* Form */}
            <div className="bg-white p-6 rounded shadow mb-8">
                <h2 className="text-xl font-semibold mb-4">{isEditing ? 'Edit Car' : 'Add New Car'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input className="border p-2 rounded" placeholder="Car Name (e.g. Audi A1)" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                    <input className="border p-2 rounded" placeholder="Model (e.g. Audi)" value={formData.model} onChange={e => setFormData({ ...formData, model: e.target.value })} required />
                    <input className="border p-2 rounded" placeholder="Rent Price (e.g. $ 45)" value={formData.rent} onChange={e => setFormData({ ...formData, rent: e.target.value })} required />
                    <input className="border p-2 rounded" placeholder="Image URL" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} required />
                    <div className="md:col-span-2">
                        <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
                            {isEditing ? 'Update Car' : 'Add Car'}
                        </button>
                        {isEditing && (
                            <button type="button" onClick={() => { setIsEditing(null); setFormData({ name: '', model: '', rent: '', image: '' }) }} className="ml-2 bg-gray-500 text-white px-4 py-2 rounded">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cars.map(car => (
                    <div key={car._id} className="bg-white rounded shadow overflow-hidden">
                        <img src={car.image} alt={car.name} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-lg font-bold">{car.name}</h3>
                            <p className="text-gray-600">{car.model}</p>
                            <p className="text-orange-500 font-bold mt-2">{car.rent} / day</p>
                            <div className="mt-4 flex space-x-2">
                                <button onClick={() => handleEdit(car)} className="flex-1 bg-blue-500 text-white py-1 rounded hover:bg-blue-600">Edit</button>
                                <button onClick={() => handleDelete(car._id)} className="flex-1 bg-red-500 text-white py-1 rounded hover:bg-red-600">Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
