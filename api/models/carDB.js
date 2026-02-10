const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    name: { type: String, required: true },
    model: { type: String, required: true },
    rent: { type: String, required: true },
    image: { type: String }, // URL or path to image
});

const Car = mongoose.model('Car', carSchema);

module.exports = Car;
