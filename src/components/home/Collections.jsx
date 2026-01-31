import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Collections = () => {
    const collections = [
        {
            id: 'sherwani',
            name: 'Sherwani',
            description: 'Regal traditional wear with intricate embroidery and luxurious fabrics',
            icon: '👑',
            gradient: 'from-amber-600/20 to-luxury-green/20',
        },
        {
            id: 'suits',
            name: 'Designer Suits',
            description: 'Contemporary elegance meets classic tailoring',
            icon: '🎩',
            gradient: 'from-luxury-green/20 to-blue-600/20',
        },
        {
            id: 'kurtha',
            name: 'Kurtha Sets',
            description: 'Comfortable yet sophisticated ethnic ensembles',
            icon: '✨',
            gradient: 'from-purple-600/20 to-luxury-green/20',
        },
        {
            id: 'waistcoats',
            name: 'Waistcoats',
            description: 'Add a touch of refinement to any outfit',
            icon: '🎯',
            gradient: 'from-luxury-green/20 to-teal-600/20',
        },
        {
            id: 'jodhpuri',
            name: 'Jodhpuri',
            description: 'Royal heritage with modern sophistication',
            icon: '⚜️',
            gradient: 'from-red-600/20 to-luxury-green/20',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section className="section-padding bg-luxury-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-6 py-2 glass rounded-full text-luxury-gold text-sm font-medium mb-4">
                        Our Collections
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                        Exquisite Wedding Attire
                    </h2>
                    <p className="text-luxury-ivory/70 text-lg max-w-2xl mx-auto">
                        Discover our curated collection of premium men's wedding and ethnic wear,
                        crafted with precision and passion
                    </p>
                </motion.div>

                {/* Collections Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {collections.map((collection) => (
                        <motion.div
                            key={collection.id}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="card-hover group"
                        >
                            <Link to={`/collections#${collection.id}`}>
                                <div className={`glass rounded-2xl p-8 h-full bg-gradient-to-br ${collection.gradient} border border-luxury-gold/10`}>
                                    <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                        {collection.icon}
                                    </div>
                                    <h3 className="text-2xl font-display font-bold text-luxury-ivory mb-3">
                                        {collection.name}
                                    </h3>
                                    <p className="text-luxury-ivory/70 mb-6">
                                        {collection.description}
                                    </p>
                                    <div className="flex items-center text-luxury-gold font-medium group-hover:translate-x-2 transition-transform duration-300">
                                        <span>Explore Collection</span>
                                        <svg
                                            className="w-5 h-5 ml-2"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link to="/collections">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="luxury-btn glass text-luxury-ivory px-8 py-4 rounded-full font-semibold border border-luxury-gold/30"
                        >
                            View All Collections
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Collections;
