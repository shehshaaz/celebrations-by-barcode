import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
    {
        branch: {
            type: String,
            required: [true, 'Branch is required'],
            enum: ['kozhikode', 'malappuram', 'kochi', 'bangalore'],
        },
        eventType: {
            type: String,
            required: [true, 'Event type is required'],
        },
        outfitPreference: {
            type: String,
            required: [true, 'Outfit preference is required'],
        },
        eventDate: {
            type: Date,
            required: [true, 'Event date is required'],
        },
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
        },
        phone: {
            type: String,
            required: [true, 'Phone number is required'],
            trim: true,
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'completed', 'cancelled'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
    }
);

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
