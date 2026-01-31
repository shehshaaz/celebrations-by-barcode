import express from 'express';
import Event from '../models/Event.js';

const router = express.Router();

// GET - Get all events with filtering
router.get('/', async (req, res) => {
    try {
        const { branch, eventType, status, featured } = req.query;

        const filter = {};
        if (branch && branch !== 'all') filter.branch = branch;
        if (eventType) filter.eventType = eventType;
        if (status) filter.status = status;
        if (featured) filter.featured = featured === 'true';

        const events = await Event.find(filter).sort({ date: -1 });

        res.status(200).json({
            success: true,
            count: events.length,
            data: events,
        });
    } catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch events',
            error: error.message,
        });
    }
});

// GET - Get upcoming events
router.get('/upcoming', async (req, res) => {
    try {
        const { branch, eventType, limit } = req.query;

        const filter = { status: 'upcoming' };
        if (branch && branch !== 'all') filter.branch = branch;
        if (eventType) filter.eventType = eventType;

        let query = Event.find(filter).sort({ date: 1 });

        if (limit) {
            query = query.limit(parseInt(limit));
        }

        const events = await query;

        res.status(200).json({
            success: true,
            count: events.length,
            data: events,
        });
    } catch (error) {
        console.error('Error fetching upcoming events:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch upcoming events',
            error: error.message,
        });
    }
});

// GET - Get single event by ID
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found',
            });
        }

        res.status(200).json({
            success: true,
            data: event,
        });
    } catch (error) {
        console.error('Error fetching event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch event',
            error: error.message,
        });
    }
});

// POST - Create new event (Admin)
router.post('/', async (req, res) => {
    try {
        const {
            title,
            description,
            eventType,
            date,
            time,
            branch,
            location,
            image,
            registrationLink,
            capacity,
            featured,
        } = req.body;

        // Validation
        if (!title || !description || !eventType || !date || !time || !branch || !location) {
            return res.status(400).json({
                success: false,
                message: 'All required fields must be provided',
            });
        }

        // Determine status based on date
        const eventDate = new Date(date);
        const now = new Date();
        const status = eventDate < now ? 'past' : 'upcoming';

        // Create event
        const event = new Event({
            title,
            description,
            eventType,
            date,
            time,
            branch,
            location,
            image: image || '/events/default-event.jpg',
            status,
            registrationLink: registrationLink || '',
            capacity: capacity || 0,
            featured: featured || false,
        });

        await event.save();

        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: event,
        });
    } catch (error) {
        console.error('Error creating event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create event',
            error: error.message,
        });
    }
});

// PUT - Update event
router.put('/:id', async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found',
            });
        }

        // Update status if date changed
        await event.updateStatus();

        res.status(200).json({
            success: true,
            message: 'Event updated successfully',
            data: event,
        });
    } catch (error) {
        console.error('Error updating event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update event',
            error: error.message,
        });
    }
});

// DELETE - Delete event
router.delete('/:id', async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Event deleted successfully',
        });
    } catch (error) {
        console.error('Error deleting event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete event',
            error: error.message,
        });
    }
});

// POST - Register for event
router.post('/:id/register', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found',
            });
        }

        // Check if event is full
        if (event.capacity > 0 && event.registeredCount >= event.capacity) {
            return res.status(400).json({
                success: false,
                message: 'Event is full',
            });
        }

        // Increment registered count
        event.registeredCount += 1;
        await event.save();

        res.status(200).json({
            success: true,
            message: 'Successfully registered for event',
            data: event,
        });
    } catch (error) {
        console.error('Error registering for event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to register for event',
            error: error.message,
        });
    }
});

export default router;
