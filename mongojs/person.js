const mongoose = require('mongoose');
const personschema = new mongoose.Schema({
    name: String,
    age: Number,
    favouriteFoods: [String]
})

module.exports = mongoose.model('Person', personschema);