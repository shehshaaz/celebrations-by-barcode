import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Collections = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location]);

    const collections = [
        {
            id: 'sherwani',
            name: 'Sherwani Collection',
            description: 'Regal traditional wear with intricate embroidery and luxurious fabrics. Perfect for weddings and grand celebrations.',
            icon: '👑',
            features: ['Hand Embroidery', 'Premium Silk', 'Custom Designs', 'Royal Finish'],
            priceRange: '₹25,000 - ₹1,50,000',
        },
        {
            id: 'suits',
            name: 'Designer Suits',
            description: 'Contemporary elegance meets classic tailoring. Sophisticated suits for modern grooms.',
            icon: '🎩',
            features: ['Italian Fabrics', 'Slim Fit', 'Modern Cuts', 'Luxury Lining'],
            priceRange: '₹15,000 - ₹75,000',
        },
        {
            id: 'kurtha',
            name: 'Kurtha Sets',
            description: 'Comfortable yet sophisticated ethnic ensembles for various occasions.',
            icon: '✨',
            features: ['Cotton & Silk', 'Elegant Prints', 'Comfortable Fit', 'Versatile Styles'],
            priceRange: '₹5,000 - ₹30,000',
        },
        {
            id: 'waistcoats',
            name: 'Waistcoats',
            description: 'Add a touch of refinement to any outfit with our premium waistcoat collection.',
            icon: '🎯',
            features: ['Brocade Fabrics', 'Intricate Patterns', 'Perfect Fit', 'Versatile Pairing'],
            priceRange: '₹3,000 - ₹20,000',
        },
        {
            id: 'jodhpuri',
            name: 'Jodhpuri Collection',
            description: 'Royal heritage with modern sophistication. The perfect blend of tradition and style.',
            icon: '⚜️',
            features: ['Royal Designs', 'Premium Fabrics', 'Elegant Buttons', 'Classic Collars'],
            priceRange: '₹20,000 - ₹1,00,000',
        },
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="section-padding bg-gradient-to-br from-luxury-black via-luxury-green/10 to-luxury-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-6 py-2 glass rounded-full text-luxury-gold text-sm font-medium mb-6">
                            Our Collections
                        </span>
                        <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6">
                            Exquisite Wedding Attire
                        </h1>
                        <p className="text-luxury-ivory/80 text-lg max-w-3xl mx-auto">
                            Explore our curated collection of premium men's wedding and ethnic wear,
                            each piece crafted with precision, passion, and attention to detail.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Collections */}
            <section className="section-padding bg-luxury-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
                    {collections.map((collection, index) => (
                        <motion.div
                            key={collection.id}
                            id={collection.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Image Placeholder */}
                            <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="glass rounded-2xl overflow-hidden aspect-[4/5] flex items-center justify-center text-8xl bg-gradient-to-br from-luxury-green/20 to-luxury-black"
                                >
                                    {collection.icon}
                                </motion.div>
                            </div>

                            {/* Content */}
                            <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                                <span className="inline-block px-4 py-1 glass rounded-full text-luxury-gold text-xs font-medium mb-4">
                                    {collection.priceRange}
                                </span>
                                <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                                    {collection.name}
                                </h2>
                                <p className="text-luxury-ivory/80 text-lg mb-6 leading-relaxed">
                                    {collection.description}
                                </p>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-3 mb-8">
                                    {collection.features.map((feature) => (
                                        <div
                                            key={feature}
                                            className="flex items-center space-x-2 text-luxury-ivory/70"
                                        >
                                            <svg
                                                className="w-5 h-5 text-luxury-gold flex-shrink-0"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            <span className="text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <div className="flex flex-wrap gap-4">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="luxury-btn bg-luxury-green text-luxury-ivory px-8 py-3 rounded-full font-semibold"
                                    >
                                        Book Consultation
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="luxury-btn glass text-luxury-ivory px-8 py-3 rounded-full font-semibold border border-luxury-gold/30"
                                    >
                                        View Designs
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Collections;
