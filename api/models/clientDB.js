const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    phone: String,
    isAdmin: {type: Boolean, default: false}
})

const Client = mongoose.model('Client', clientSchema);

module.exports = Client;