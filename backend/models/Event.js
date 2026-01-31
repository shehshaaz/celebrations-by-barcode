import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Event title is required'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Event description is required'],
        },
        eventType: {
            type: String,
            required: [true, 'Event type is required'],
            enum: ['Exhibition', 'Trunk Show', 'Bridal Meet', 'Fashion Show', 'Workshop', 'Other'],
        },
        date: {
            type: Date,
            required: [true, 'Event date is required'],
        },
        time: {
            type: String,
            required: [true, 'Event time is required'],
        },
        branch: {
            type: String,
            required: [true, 'Branch is required'],
            enum: ['kasaragod', 'mangalore', 'kannur', 'kozhikode', 'all'],
        },
        location: {
            type: String,
            required: [true, 'Location is required'],
        },
        image: {
            type: String,
            default: '/events/default-event.jpg',
        },
        status: {
            type: String,
            enum: ['upcoming', 'past', 'ongoing'],
            default: 'upcoming',
        },
        registrationLink: {
            type: String,
            default: '',
        },
        capacity: {
            type: Number,
            default: 0,
        },
        registeredCount: {
            type: Number,
            default: 0,
        },
        featured: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Virtual to check if event is full
eventSchema.virtual('isFull').get(function () {
    if (this.capacity === 0) return false;
    return this.registeredCount >= this.capacity;
});

// Method to update status based on date
eventSchema.methods.updateStatus = function () {
    const now = new Date();
    const eventDate = new Date(this.date);

    if (eventDate < now) {
        this.status = 'past';
    } else {
        this.status = 'upcoming';
    }

    return this.save();
};

const Event = mongoose.model('Event', eventSchema);

export default Event;
