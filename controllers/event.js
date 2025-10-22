/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/
const Event = require("../models/event");

const getEvents = async (sortBy = "date", sort = "asc", page = 1, limit = 10, category) => {
    let filter = {};
    if (category) {
        filter.category = category;
    }

    const events = await Event
        .find(filter)
        .populate("organizer")
        .limit(limit)
        .skip((page - 1) * limit)
        .sort({[sortBy]: sort === "desc" ? -1 : 1});
    return events;
}

const getEvent = async (id) => {
    const event = await Event
        .findById(id)
        .populate("organizer");
    return event;
}

const AddNewEvent = async (title, organizer, date, location, category, description) => {
    const newEvent = new Event({
        title, organizer, date, location, category, description
    });
    await newEvent.save();
    return newEvent;
}

const updateEvent = async (id, title, organizer, date, location, category, description) => {
    const updatedEvent = await Event.findByIdAndUpdate(
        id,
        {
            title, organizer, date, location, category, description
        },
        {
            new: true
        }
    );
    return updatedEvent;
}

const deleteEvent = async (id) => {
    return await Event.findByIdAndDelete(id);
}

module.exports = { getEvents, getEvent, AddNewEvent, updateEvent, deleteEvent };