/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/

// import
const express = require("express");
const router = express.Router();
const { getRegistrationsByEvent, createRegistration } = require("../controllers/registration");

router.get("/", async (req, res) => {
    try {
        const event = req.query.event;
        const registrations = await getRegistrationsByEvent(event);
        res.status(200).send(registrations);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: error.message});
    }
});

router.post("/", async (req, res) => {
    try {
        const event = req.body.event;
        const name = req.body.name;
        const email = req.body.email;
        const phone = req.body.phone;
        const newRegistration = await createRegistration(event, name, email, phone);
        res.status(200).send(newRegistration);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: error.message});
    }
});

module.exports = router;