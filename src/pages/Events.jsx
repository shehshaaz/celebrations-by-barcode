import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        branch: 'all',
        eventType: 'all',
        status: 'upcoming',
    });

    const branches = [
        { id: 'all', name: 'All Branches' },
        { id: 'kasaragod', name: 'Kasaragod' },
        { id: 'mangalore', name: 'Mangalore' },
        { id: 'kannur', name: 'Kannur' },
        { id: 'kozhikode', name: 'Kozhikode' },
    ];

    const eventTypes = [
        { id: 'all', name: 'All Types' },
        { id: 'Exhibition', name: 'Exhibition' },
        { id: 'Trunk Show', name: 'Trunk Show' },
        { id: 'Bridal Meet', name: 'Bridal Meet' },
        { id: 'Fashion Show', name: 'Fashion Show' },
        { id: 'Workshop', name: 'Workshop' },
    ];

    useEffect(() => {
        fetchEvents();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [filters, events]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:5000/api/events');
            setEvents(response.data.data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...events];

        // Filter by status
        if (filters.status !== 'all') {
            filtered = filtered.filter(event => event.status === filters.status);
        }

        // Filter by branch
        if (filters.branch !== 'all') {
            filtered = filtered.filter(event =>
                event.branch === filters.branch || event.branch === 'all'
            );
        }

        // Filter by event type
        if (filters.eventType !== 'all') {
            filtered = filtered.filter(event => event.eventType === filters.eventType);
        }

        setFilteredEvents(filtered);
    };

    const handleFilterChange = (filterType, value) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value,
        }));
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const getBranchName = (branchId) => {
        const branch = branches.find(b => b.id === branchId);
        return branch ? branch.name : branchId;
    };

    return (
        <div className="min-h-screen bg-luxury-black pt-28 pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-luxury-black via-luxury-green/10 to-luxury-black py-20">
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-display font-bold gradient-text mb-6">
                            Exclusive Events
                        </h1>
                        <p className="text-xl md:text-2xl text-luxury-ivory/80 font-serif max-w-3xl mx-auto">
                            Join us for royal celebrations, fashion showcases, and exclusive bridal meets
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filters Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="glass p-6 rounded-2xl"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Status Filter */}
                        <div>
                            <label className="block text-luxury-ivory/70 text-sm uppercase tracking-wider mb-3">
                                Event Status
                            </label>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleFilterChange('status', 'upcoming')}
                                    className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${filters.status === 'upcoming'
                                            ? 'bg-luxury-green text-luxury-ivory shadow-lg'
                                            : 'bg-luxury-black/50 text-luxury-ivory/60 hover:bg-luxury-black/70'
                                        }`}
                                >
                                    Upcoming
                                </button>
                                <button
                                    onClick={() => handleFilterChange('status', 'past')}
                                    className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${filters.status === 'past'
                                            ? 'bg-luxury-green text-luxury-ivory shadow-lg'
                                            : 'bg-luxury-black/50 text-luxury-ivory/60 hover:bg-luxury-black/70'
                                        }`}
                                >
                                    Past
                                </button>
                            </div>
                        </div>

                        {/* Branch Filter */}
                        <div>
                            <label className="block text-luxury-ivory/70 text-sm uppercase tracking-wider mb-3">
                                Branch
                            </label>
                            <select
                                value={filters.branch}
                                onChange={(e) => handleFilterChange('branch', e.target.value)}
                                className="w-full py-3 px-4 rounded-lg bg-luxury-black/50 text-luxury-ivory border border-luxury-gold/20 focus:border-luxury-gold focus:outline-none"
                            >
                                {branches.map(branch => (
                                    <option key={branch.id} value={branch.id}>
                                        {branch.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Event Type Filter */}
                        <div>
                            <label className="block text-luxury-ivory/70 text-sm uppercase tracking-wider mb-3">
                                Event Type
                            </label>
                            <select
                                value={filters.eventType}
                                onChange={(e) => handleFilterChange('eventType', e.target.value)}
                                className="w-full py-3 px-4 rounded-lg bg-luxury-black/50 text-luxury-ivory border border-luxury-gold/20 focus:border-luxury-gold focus:outline-none"
                            >
                                {eventTypes.map(type => (
                                    <option key={type.id} value={type.id}>
                                        {type.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Events Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                {loading ? (
                    <div className="text-center py-20">
                        <div className="inline-block w-16 h-16 border-4 border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin"></div>
                        <p className="text-luxury-ivory/60 mt-4">Loading events...</p>
                    </div>
                ) : filteredEvents.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-6xl mb-4">📅</div>
                        <h3 className="text-2xl font-display text-luxury-ivory mb-2">No Events Found</h3>
                        <p className="text-luxury-ivory/60">
                            {filters.status === 'upcoming'
                                ? 'No upcoming events at the moment. Check back soon!'
                                : 'No past events to display.'}
                        </p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredEvents.map((event, index) => (
                            <motion.div
                                key={event._id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="glass rounded-2xl overflow-hidden border border-luxury-gold/20 hover:border-luxury-gold/50 transition-all duration-300 card-hover">
                                    {/* Event Image */}
                                    <div className="relative h-56 bg-gradient-to-br from-luxury-green/30 to-luxury-gold/30 overflow-hidden">
                                        <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
                                            {event.eventType === 'Exhibition' && '🎨'}
                                            {event.eventType === 'Trunk Show' && '👔'}
                                            {event.eventType === 'Bridal Meet' && '💍'}
                                            {event.eventType === 'Fashion Show' && '✨'}
                                            {event.eventType === 'Workshop' && '🎓'}
                                            {!['Exhibition', 'Trunk Show', 'Bridal Meet', 'Fashion Show', 'Workshop'].includes(event.eventType) && '🎉'}
                                        </div>

                                        {/* Event Type Badge */}
                                        <div className="absolute top-4 left-4">
                                            <span className="inline-block px-4 py-2 bg-luxury-gold text-luxury-black text-sm font-bold rounded-full">
                                                {event.eventType}
                                            </span>
                                        </div>

                                        {/* Featured Badge */}
                                        {event.featured && (
                                            <div className="absolute top-4 right-4">
                                                <span className="inline-block px-4 py-2 bg-luxury-green text-luxury-ivory text-sm font-bold rounded-full">
                                                    Featured
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Event Details */}
                                    <div className="p-6">
                                        <h3 className="text-2xl font-display font-bold text-luxury-ivory mb-3 group-hover:gradient-text transition-all">
                                            {event.title}
                                        </h3>

                                        <p className="text-luxury-ivory/70 mb-4 line-clamp-2">
                                            {event.description}
                                        </p>

                                        {/* Date & Time */}
                                        <div className="flex items-start space-x-2 mb-3">
                                            <span className="text-luxury-gold text-lg">📅</span>
                                            <div>
                                                <p className="text-luxury-ivory text-sm font-semibold">
                                                    {formatDate(event.date)}
                                                </p>
                                                <p className="text-luxury-ivory/60 text-sm">
                                                    {event.time}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Location */}
                                        <div className="flex items-start space-x-2 mb-4">
                                            <span className="text-luxury-gold text-lg">📍</span>
                                            <div>
                                                <p className="text-luxury-ivory text-sm font-semibold">
                                                    {getBranchName(event.branch)}
                                                </p>
                                                <p className="text-luxury-ivory/60 text-sm">
                                                    {event.location}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Capacity Info */}
                                        {event.capacity > 0 && (
                                            <div className="mb-4 p-3 bg-luxury-black/50 rounded-lg">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-luxury-ivory/70 text-sm">Seats Available</span>
                                                    <span className="text-luxury-gold font-semibold text-sm">
                                                        {event.capacity - event.registeredCount} / {event.capacity}
                                                    </span>
                                                </div>
                                                <div className="w-full bg-luxury-black/70 rounded-full h-2">
                                                    <div
                                                        className="bg-luxury-green h-2 rounded-full transition-all"
                                                        style={{
                                                            width: `${(event.registeredCount / event.capacity) * 100}%`,
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}

                                        {/* CTA Button */}
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`w-full py-3 rounded-full font-semibold transition-all ${event.status === 'past'
                                                    ? 'bg-luxury-black/50 text-luxury-ivory/40 cursor-not-allowed'
                                                    : event.capacity > 0 && event.registeredCount >= event.capacity
                                                        ? 'bg-luxury-black/50 text-luxury-ivory/40 cursor-not-allowed'
                                                        : 'luxury-btn bg-luxury-green text-luxury-ivory hover:shadow-lg'
                                                }`}
                                            disabled={event.status === 'past' || (event.capacity > 0 && event.registeredCount >= event.capacity)}
                                        >
                                            {event.status === 'past'
                                                ? 'Event Ended'
                                                : event.capacity > 0 && event.registeredCount >= event.capacity
                                                    ? 'Event Full'
                                                    : 'Register Now'}
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Events;
