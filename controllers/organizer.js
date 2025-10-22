/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/
const Organizer = require("../models/organizer");

const getOrganizers = async () => {
    const organizers = await Organizer.find();
    return organizers;
}

const getOrganizer = async (id) => {
    const organizer = await Organizer.findById(id);
    return organizer;
}

const AddNewOrganizer = async (name, bio, contact) => {
    const newOrganizer = new Organizer({
        name, bio, contact
    });
    await newOrganizer.save();
    return newOrganizer;
}

const updateOrganizer = async (id, name, bio, contact) => {
    const updatedOrganizer = await Organizer.findByIdAndUpdate(
        id,
        {
            name, bio, contact
        },
        {
            new: true
        }
    );
    return updatedOrganizer;
}

const deleteOrganizer = async (id) => {
    return await Organizer.findByIdAndDelete(id);
}

module.exports = { getOrganizers, getOrganizer, AddNewOrganizer, updateOrganizer, deleteOrganizer };