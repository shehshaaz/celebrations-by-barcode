import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from './models/Event.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Configure dotenv
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const events = [
    {
        title: "The Royal Groom Showcase 2026",
        description: "Experience the latest trends in luxury wedding wear for grooms. Featuring exclusive sherwanis, bandhgalas, and bespoke suits crafted for the modern maharaja. Join us for a personal styling session with our expert designers.",
        eventType: "Exhibition",
        date: new Date('2026-03-15T10:00:00'),
        time: "10:00 AM - 8:00 PM",
        branch: "kozhikode",
        location: "Celebrations by Barcode, Mavoor Road, Kozhikode",
        image: "/events/royal-groom.jpg",
        status: "upcoming",
        capacity: 100,
        registeredCount: 45,
        featured: true
    },
    {
        title: "Summer Wedding Collection Launch",
        description: "Be the first to witness our breathable yet opulent summer wedding collection. Light fabrics, pastel hues, and intricate embroidery perfect for the season's celebrations.",
        eventType: "Fashion Show",
        date: new Date('2026-04-05T18:00:00'),
        time: "6:00 PM - 9:00 PM",
        branch: "mangalore",
        location: "Grand Ballroom, Taj Gateway, Mangalore",
        image: "/events/summer-collection.jpg",
        status: "upcoming",
        capacity: 150,
        registeredCount: 20,
        featured: true
    },
    {
        title: "Bespoke Tailoring Workshop",
        description: "Learn about the art of bespoke tailoring. Understand fabrics, cuts, and fits that define a perfect suit. An exclusive session for groom-to-be's.",
        eventType: "Workshop",
        date: new Date('2026-03-22T14:00:00'),
        time: "2:00 PM - 5:00 PM",
        branch: "kannur",
        location: "Celebrations by Barcode, Thavakkara, Kannur",
        image: "/events/tailoring.jpg",
        status: "upcoming",
        capacity: 30,
        registeredCount: 12,
        featured: false
    },
    {
        title: "Kochi Head Branch Grand Opening",
        description: "Join us as we open our newest flagship store in Kochi. Celebrity guests, live music, and exclusive inauguration offers await you.",
        eventType: "Exhibition",
        date: new Date('2026-03-01T10:00:00'),
        time: "10:00 AM onwards",
        branch: "kozhikode", // Temporarily using available branch for filtering
        location: "MG Road, Near Metro Station, Kochi",
        image: "/events/kochi-opening.jpg",
        status: "upcoming",
        capacity: 500,
        registeredCount: 150,
        featured: true
    },
    {
        title: "Bridal & Groom Meet 2025",
        description: "A collaborative event with top wedding planners and bridal wear designers. Plan your entire wedding look under one roof.",
        eventType: "Bridal Meet",
        date: new Date('2025-12-10T11:00:00'),
        time: "11:00 AM - 6:00 PM",
        branch: "kasaragod",
        location: "Celebrations by Barcode, Kasaragod",
        image: "/events/bridal-meet.jpg",
        status: "past",
        capacity: 200,
        registeredCount: 180,
        featured: false
    },
    {
        title: "Winter Velvet Trunk Show",
        description: "An exclusive trunk show featuring our premium velvet collection, perfect for winter weddings and evening receptions.",
        eventType: "Trunk Show",
        date: new Date('2025-11-15T10:00:00'),
        time: "10:00 AM - 7:00 PM",
        branch: "kozhikode",
        location: "Celebrations by Barcode, Kozhikode",
        image: "/events/velvet.jpg",
        status: "past",
        capacity: 50,
        registeredCount: 50,
        featured: false
    }
];

const seedDB = async () => {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/celebrations-barcode');
        console.log('✅ Connected to MongoDB');

        // Clear existing events
        await Event.deleteMany({});
        console.log('🗑️  Cleared existing events');

        // Insert new events
        await Event.insertMany(events);
        console.log('🌱 Seeded events successfully');

        // Close connection
        await mongoose.connection.close();
        console.log('👋 Connection closed');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
