const express = require('express');
const Hospital = require('../models/hospital');

const router = express.Router();

// WELCOME ROUTE
router.get('/', (req, res) => {
    res.send("Welcome to Hospital APIs");
});

// GET ALL HOSPITALS
router.get('/hospitals', async (req, res) => {
    try {
        const hospitals = await Hospital.find();
        res.status(200).json(hospitals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET HOSPITAL BY ID
router.get('/hospitals/:id', async (req, res) => {
    try {
        const hospital = await Hospital.findOne({ id: req.params.id });

        if (!hospital) {
            return res.status(404).json({ message: "Hospital not found" });
        }

        res.status(200).json(hospital);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ADD NEW HOSPITAL
router.post('/hospitals', async (req, res) => {
    try {
        const { id, name, city, totalBeds, availableBeds } = req.body;

        const newHospital = new Hospital({
            id,
            name,
            city,
            totalBeds,
            availableBeds
        });

        await newHospital.save();

        res.status(201).json({
            message: "Hospital added successfully",
            hospital: newHospital
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE HOSPITAL
router.put('/hospitals/:id', async (req, res) => {
    try {
        const updatedHospital = await Hospital.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true }
        );

        if (!updatedHospital) {
            return res.status(404).json({ message: "Hospital not found" });
        }

        res.status(200).json({
            message: "Hospital updated successfully",
            hospital: updatedHospital
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE HOSPITAL
router.delete('/hospitals/:id', async (req, res) => {
    try {
        const deletedHospital = await Hospital.findOneAndDelete({ id: req.params.id });

        if (!deletedHospital) {
            return res.status(404).json({ message: "Hospital not found" });
        }

        res.status(200).json({ message: "Hospital deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
