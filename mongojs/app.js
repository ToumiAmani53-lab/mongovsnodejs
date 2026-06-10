require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Person = require('./person');
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI,
    {
        useNewUrlParser: true,
        useUnifiedTopology: true,

    }
)
.then(()=> console.log('Connected to MongoDB'))
.catch((err) => console.error('Error connecting to MongoDB:', err));

const CreateAndSavePerson = () => {
    const person = new Person({
        name: 'Amani',
        age: 22,
        favouriteFoods: ['burger', 'pasta']
    });

person.save((err, data)=>{
    if (err) return console.log(err);
    console.log('Saved', data);
});
};

const CreateManyPeople = () => {
const arrayOfPeople = [
        {name: 'Amani', age:22, favouriteFoods: ['burger', 'pasta']},
        {name: 'Sally', age:30, favouriteFoods: ['pizza', 'salad']},
        {name: 'Georgi', age: 29, favouriteFoods: ['steak', 'fries']}
]
    Person.create(arrayOfPeople, (err, data) => {
        if (err) return console.log(err);
        console.log('Created many people:', data);
    });
};

const FindPeopleByName = (name)=> {
    Person.find({name: name}, (err, data) => {
        if (err) return console.log(err);
        console.log('Found people:', data);
    });
};
const FindOneByFood = (food) => {
    Person.findOne({favouriteFoods: food}, (err, data)=> {
        if (err) return console.log(err);
        console.log('Found one person:', data);
    })
};
const FindPersonById = (personId) => {
    Person.findById({id: personId}, (err, data) => {
        if (err) return console.log(err);
        console.log('Found person by Id:', data);
    });
};
//Classic update
const addFood = (personId) => {
    person.findById({id: personId}, (err, person) => {
        if (err) return console.log(err);
        person.favouriteFoods.push('hamburger');

        person.save((err, updated) => {
            if (err) return console.log(err);
            console.log('Updated person:', updated);
        });
    });
};
//Find and update
const UpdateAge = (name) => {
    person.FindOneAndUpdate(
        {name},
        {age: 30},
        {new: true},
        (err, updated) => {
            if (err) return console.log(err);
            console.log('Updated age:', updated);
        }
    )};

//Delete one person by Id
const DeletePersonById = (personId) => {
    person.FindPersonByIdAndRemove({
        id: personId
    }, (err, data) => {
        if (err) return console.log(err);
        console.log('Deleted person:', data);
    });
};
//Delete by name
const DeletePersonByName = (name) => {
    person.remove({name: 'Mary'}, (err, data) => {
        if (err) return console.log(err);
        console.log('Deleted people named Mary:', data);
    });
};
//Chain search quer helpers
const QueryChain = (favouriteFoods) => {
    person.find({favouriteFoods: burittos})
    .sort("name")
    .limit(2)
    .select(-age)
    .exec((err, data) => {
        if (err) return console.log(err);
        console.log('Query chain result:', data);
    });
};

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});



