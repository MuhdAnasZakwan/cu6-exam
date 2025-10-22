/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/

// import
const Registration = require("../models/registration");

const getRegistrationsByEvent = async (event) => {
    // check event query
    let filter = {}
    if (!event) {
        throw new Error("No event chosen");
    } else {
        filter.event = event;
    }

    // get registration
    const registration = await Registration
        .find(filter)
        .populate("event");
    return registration;
};

const createRegistration = async (event, name, email, phone) => {
    // check email exist
    const emailExist = await Registration.findOne({email: email});
    if (emailExist) {
        throw new Error("Email already exist");
    }

    // create registration
    const newRegistration = new Registration({
        event, name, email, phone
    });
    await newRegistration.save();
    return newRegistration;
}

// export
module.exports = {getRegistrationsByEvent, createRegistration}