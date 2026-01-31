import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const Branches = () => {
    const [selectedBranch, setSelectedBranch] = useState('');
    const [formData, setFormData] = useState({
        branch: '',
        eventType: '',
        outfitPreference: '',
        eventDate: '',
        name: '',
        phone: '',
    });

    const branches = [
        {
            id: 'kasaragod',
            name: 'Kasaragod – Head Branch',
            address: 'Sriram Arcade, IC Bhandary Rd',
            city: 'Kasaragod, Kerala – 671121',
            phone: '+91 1234567890',
            mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4792.928611633891!2d74.98674227585273!3d12.502535624987031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba483ee6bc44e79%3A0x54f66c704fa6c1f7!2sCelebrations%20By%20Barcode!5e1!3m2!1sen!2sin!4v1769900007981!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
        },
        {
            id: 'mangalore',
            name: 'Mangalore Branch',
            address: 'Muroor centre, Bendoorwell, Kankanady ',
            city: 'Mangaluru, Karnataka - 575002',
            phone: '+91 1234567891',
            mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4785.996104276369!2d74.85126278506982!3d12.870933784696438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35bbfabe6d5c7%3A0x31a4075a71fb10ab!2sCelebrations%20by%20Barcode%2C%20Mangaluru!5e1!3m2!1sen!2sin!4v1769900157309!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
        },
        {
            id: 'kannur',
            name: 'Kannur Branch',
            address: 'Thavakkara, Kannur ',
            city: 'Kerala - 670002',
            phone: '+91 1234567892',
            mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4804.419796207519!2d75.36538907584709!3d11.867135238127803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba4230015e0cc93%3A0xf655d3f930153fff!2sCelebrations%20By%20Barcode!5e1!3m2!1sen!2sin!4v1769900305788!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
        },
        {
            id: 'kozhikode',
            name: 'Kozhikode Branch',
            address: '4th Gate, PT Usha Rd, 4th Gate, Vellayil',
            city: 'Kozhikode, Kerala – 673032',
            phone: '+91 1234567893',
            mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4814.855898261823!2d75.77353257584203!3d11.259516250095642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65936c11b50b3%3A0x1d6158d1cbffd9fb!2sCelebrations%20by%20Barcode%20calicut!5e1!3m2!1sen!2sin!4v1769900438299!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
        },
    ];

    const eventTypes = ['Wedding', 'Reception', 'Engagement', 'Festive', 'Other'];
    const outfitTypes = ['Sherwani', 'Designer Suit', 'Kurtha Set', 'Waistcoat', 'Jodhpuri'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (name === 'branch') {
            setSelectedBranch(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/appointments', formData);
            alert('Appointment booked successfully! We will contact you soon.');
            setFormData({
                branch: '',
                eventType: '',
                outfitPreference: '',
                eventDate: '',
                name: '',
                phone: '',
            });
            setSelectedBranch('');
        } catch (error) {
            console.error('Error booking appointment:', error);
            alert('There was an error booking your appointment. Please try again.');
        }
    };

    return (
        <div className="pt-20 min-h-screen bg-luxury-black">
            {/* Hero */}
            <section className="section-padding bg-gradient-to-br from-luxury-black via-luxury-green/10 to-luxury-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="inline-block px-6 py-2 glass rounded-full text-luxury-gold text-sm font-medium mb-6">
                            Visit Us
                        </span>
                        <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6">
                            Our Branches
                        </h1>
                        <p className="text-luxury-ivory/80 text-lg max-w-3xl mx-auto">
                            Visit any of our 4 premium locations across South India for a personalized consultation
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Branches Grid */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                        {branches.map((branch, index) => (
                            <motion.div
                                key={branch.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-2xl overflow-hidden card-hover"
                            >
                                {/* Map */}
                                <div className="h-64 bg-luxury-green/20 flex items-center justify-center">
                                    <div className="text-6xl">📍</div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-2xl font-display font-bold gradient-text mb-3">
                                        {branch.name}
                                    </h3>
                                    <div className="space-y-2 text-luxury-ivory/70 mb-6">
                                        <p className="flex items-start space-x-2">
                                            <span className="text-luxury-gold">📍</span>
                                            <span>
                                                {branch.address}<br />{branch.city}
                                            </span>
                                        </p>
                                        <p className="flex items-center space-x-2">
                                            <span className="text-luxury-gold">📞</span>
                                            <span>{branch.phone}</span>
                                        </p>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setSelectedBranch(branch.id)}
                                        className="w-full luxury-btn bg-luxury-green text-luxury-ivory py-3 rounded-full font-semibold"
                                    >
                                        Book Appointment
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Appointment Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto glass rounded-2xl p-8"
                    >
                        <h2 className="text-3xl font-display font-bold gradient-text mb-6 text-center">
                            Book Your Consultation
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Branch Selection */}
                                <div>
                                    <label className="block text-luxury-ivory/80 mb-2 text-sm font-medium">
                                        Select Branch *
                                    </label>
                                    <select
                                        name="branch"
                                        value={formData.branch}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-luxury-green"
                                    >
                                        <option value="">Choose a branch</option>
                                        {branches.map((branch) => (
                                            <option key={branch.id} value={branch.id}>
                                                {branch.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Event Type */}
                                <div>
                                    <label className="block text-luxury-ivory/80 mb-2 text-sm font-medium">
                                        Event Type *
                                    </label>
                                    <select
                                        name="eventType"
                                        value={formData.eventType}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-luxury-green"
                                    >
                                        <option value="">Select event type</option>
                                        {eventTypes.map((type) => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Outfit Preference */}
                                <div>
                                    <label className="block text-luxury-ivory/80 mb-2 text-sm font-medium">
                                        Preferred Outfit *
                                    </label>
                                    <select
                                        name="outfitPreference"
                                        value={formData.outfitPreference}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-luxury-green"
                                    >
                                        <option value="">Select outfit type</option>
                                        {outfitTypes.map((type) => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Event Date */}
                                <div>
                                    <label className="block text-luxury-ivory/80 mb-2 text-sm font-medium">
                                        Event Date *
                                    </label>
                                    <input
                                        type="date"
                                        name="eventDate"
                                        value={formData.eventDate}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-luxury-green"
                                    />
                                </div>

                                {/* Name */}
                                <div>
                                    <label className="block text-luxury-ivory/80 mb-2 text-sm font-medium">
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your full name"
                                        className="w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-luxury-green"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-luxury-ivory/80 mb-2 text-sm font-medium">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="+91 1234567890"
                                        className="w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-luxury-green"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full luxury-btn bg-luxury-gold text-luxury-black py-4 rounded-full font-bold text-lg"
                            >
                                Book Appointment
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Branches;
