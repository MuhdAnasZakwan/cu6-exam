/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/
const express = require("express");
const router = express.Router();
const { getEvents, getEvent, AddNewEvent, updateEvent, deleteEvent } = require("../controllers/event");

router.get("/", async (req, res) => {
    try {
        const sortBy = req.query.sortBy;
        const sort = req.query.sort;
        const page = req.query.page;
        const limit = req.query.limit;
        const category = req.query.category;
        const events = await getEvents(sortBy, sort, page, limit, category);
        res.status(200).send(events);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const event = await getEvent(id);
        res.status(200).send(event);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.post("/", async (req, res) => {
    try {
        const title = req.body.title;
        const organizer = req.body.organizer;
        const date = req.body.date;
        const location = req.body.location;
        const category = req.body.category;
        const description = req.body.description;
        const newEvent = await AddNewEvent(title, organizer, date, location, category, description);
        res.status(200).send(newEvent);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const title = req.body.title;
        const organizer = req.body.organizer;
        const date = req.body.date;
        const location = req.body.location;
        const category = req.body.category;
        const description = req.body.description;
        const updatedEvent = await updateEvent(id, title, organizer, date, location, category, description);
        res.status(200).send(updatedEvent);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await deleteEvent(id);
        res.status(200).send({message: `Event #${id} has been deleted`});
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

module.exports = router;