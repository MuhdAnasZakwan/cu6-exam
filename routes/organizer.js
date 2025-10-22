/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/
const express = require("express");
const router = express.Router();
const { getOrganizers, getOrganizer, AddNewOrganizer, updateOrganizer, deleteOrganizer } = require("../controllers/organizer");

router.get("/", async (req, res) => {
    try {
        const organizers = await getOrganizers();
        res.status(200).send(organizers);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const organizer = await getOrganizer(id);
        res.status(200).send(organizer);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.post("/", async (req, res) => {
    try {
        const name = req.body.name;
        const bio = req.body.bio;
        const contact = req.body.contact;
        const newOrganizer = await AddNewOrganizer(name, bio, contact);
        res.status(200).send(newOrganizer)
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const name = req.body.name;
        const bio = req.body.bio;
        const contact = req.body.contact;
        const updatedOrganizer = await updateOrganizer(id, name, bio, contact);
        res.status(200).send(updatedOrganizer);
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await deleteOrganizer(id);
        res.status(200).send({message: `Organizer #${id} has been deleted`});
    } catch (error) {
        console.log(error);
        res.status(400).send({message: "Unknown error"});
    }
});

module.exports = router;