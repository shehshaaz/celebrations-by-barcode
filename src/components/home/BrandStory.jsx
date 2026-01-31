import { motion } from 'framer-motion';

const BrandStory = () => {
    const values = [
        {
            icon: '🎯',
            title: 'Heritage Craftsmanship',
            description: 'Traditional techniques passed down through generations',
        },
        {
            icon: '💎',
            title: 'Modern Luxury',
            description: 'Contemporary designs that reflect today\'s elegance',
        },
        {
            icon: '✨',
            title: 'Cultural Richness',
            description: 'Celebrating the beauty of Indian wedding traditions',
        },
        {
            icon: '👑',
            title: 'Royal Experience',
            description: 'Making every groom feel like royalty',
        },
    ];

    return (
        <section className="section-padding bg-luxury-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Story Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-6 py-2 glass rounded-full text-luxury-gold text-sm font-medium mb-6">
                            Our Story
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-6">
                            Redefining Men's Wedding Fashion
                        </h2>
                        <div className="space-y-4 text-luxury-ivory/80 leading-relaxed">
                            <p>
                                <strong className="text-luxury-gold">Celebrations by Barcode</strong> is built on the vision of redefining men's wedding fashion by blending heritage craftsmanship with modern luxury.
                            </p>
                            <p>
                                Every outfit is carefully designed to reflect elegance, confidence, and cultural richness — ensuring every groom feels royal on his most important day.
                            </p>
                            <p>
                                Our master tailors bring decades of experience, combining traditional techniques with contemporary design sensibilities to create pieces that are truly timeless.
                            </p>
                            <p>
                                From the finest fabrics to the most intricate embroidery, we pay attention to every detail, because we believe that your wedding attire should be as unique and memorable as your celebration.
                            </p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="mt-8 flex flex-wrap gap-6"
                        >
                            <div className="text-center">
                                <div className="text-4xl font-bold gradient-text">15+</div>
                                <div className="text-luxury-ivory/60 text-sm mt-1">Years Experience</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold gradient-text">10K+</div>
                                <div className="text-luxury-ivory/60 text-sm mt-1">Happy Grooms</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold gradient-text">4</div>
                                <div className="text-luxury-ivory/60 text-sm mt-1">Branches</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Values Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="glass rounded-xl p-6 hover:bg-luxury-green/10 transition-colors"
                            >
                                <div className="text-5xl mb-4">{value.icon}</div>
                                <h3 className="text-xl font-display font-bold text-luxury-ivory mb-2">
                                    {value.title}
                                </h3>
                                <p className="text-luxury-ivory/70 text-sm">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
