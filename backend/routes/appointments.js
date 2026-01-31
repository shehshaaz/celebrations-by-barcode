import express from 'express';
import Appointment from '../models/Appointment.js';

const router = express.Router();

// POST - Create new appointment
router.post('/', async (req, res) => {
    try {
        const { branch, eventType, outfitPreference, eventDate, name, phone } = req.body;

        // Validation
        if (!branch || !eventType || !outfitPreference || !eventDate || !name || !phone) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            });
        }

        // Create appointment
        const appointment = new Appointment({
            branch,
            eventType,
            outfitPreference,
            eventDate,
            name,
            phone,
        });

        await appointment.save();

        res.status(201).json({
            success: true,
            message: 'Appointment booked successfully',
            data: appointment,
        });
    } catch (error) {
        console.error('Error creating appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to book appointment',
            error: error.message,
        });
    }
});

// GET - Get all appointments (for admin)
router.get('/', async (req, res) => {
    try {
        const { branch, status } = req.query;

        const filter = {};
        if (branch) filter.branch = branch;
        if (status) filter.status = status;

        const appointments = await Appointment.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments,
        });
    } catch (error) {
        console.error('Error fetching appointments:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch appointments',
            error: error.message,
        });
    }
});

// GET - Get single appointment by ID
router.get('/:id', async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found',
            });
        }

        res.status(200).json({
            success: true,
            data: appointment,
        });
    } catch (error) {
        console.error('Error fetching appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch appointment',
            error: error.message,
        });
    }
});

// PUT - Update appointment status
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Appointment updated successfully',
            data: appointment,
        });
    } catch (error) {
        console.error('Error updating appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update appointment',
            error: error.message,
        });
    }
});

// DELETE - Delete appointment
router.delete('/:id', async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndDelete(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Appointment deleted successfully',
        });
    } catch (error) {
        console.error('Error deleting appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete appointment',
            error: error.message,
        });
    }
});

export default router;
