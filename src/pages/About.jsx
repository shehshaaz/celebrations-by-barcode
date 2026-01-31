import { motion } from 'framer-motion';

const About = () => {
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
                            About Us
                        </span>
                        <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6">
                            Celebrations by Barcode
                        </h1>
                        <p className="text-luxury-ivory/80 text-xl max-w-3xl mx-auto">
                            Redefining Men's Wedding Fashion Through Heritage and Innovation
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Brand Story - Full Content */}
            <section className="section-padding">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass rounded-2xl p-8 md:p-12"
                    >
                        <h2 className="text-3xl font-display font-bold gradient-text mb-6">
                            Our Story
                        </h2>
                        <div className="space-y-4 text-luxury-ivory/80 leading-relaxed text-lg">
                            <p>
                                <strong className="text-luxury-gold">Celebrations by Barcode</strong> is built on the vision of redefining men's wedding fashion by blending heritage craftsmanship with modern luxury.
                            </p>
                            <p>
                                Every outfit is carefully designed to reflect elegance, confidence, and cultural richness — ensuring every groom feels royal on his most important day.
                            </p>
                            <p>
                                Our journey began with a simple belief: that every man deserves to look and feel extraordinary on his wedding day. We understood that wedding attire is not just clothing; it's a statement of tradition, personality, and the beginning of a new chapter.
                            </p>
                            <p>
                                With this vision, we brought together master tailors, skilled artisans, and contemporary designers to create a brand that honors the past while embracing the future. Our collections are a testament to this philosophy — each piece meticulously crafted with premium fabrics, intricate embroidery, and attention to the finest details.
                            </p>
                            <p>
                                From the bustling streets of Kozhikode to the vibrant markets of Bangalore, we've established ourselves as a trusted name in men's wedding and ethnic wear. Our four branches across South India serve as more than just stores; they are destinations where dreams are tailored into reality.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding bg-gradient-to-b from-luxury-black to-luxury-green/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass rounded-2xl p-8"
                        >
                            <div className="text-5xl mb-4">🎯</div>
                            <h3 className="text-2xl font-display font-bold gradient-text mb-4">
                                Our Mission
                            </h3>
                            <p className="text-luxury-ivory/80 leading-relaxed">
                                To provide every groom with exceptional wedding attire that combines traditional craftsmanship with contemporary design, ensuring they look and feel their absolute best on their special day.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass rounded-2xl p-8"
                        >
                            <div className="text-5xl mb-4">✨</div>
                            <h3 className="text-2xl font-display font-bold gradient-text mb-4">
                                Our Vision
                            </h3>
                            <p className="text-luxury-ivory/80 leading-relaxed">
                                To become India's most trusted and celebrated brand for men's wedding fashion, known for our commitment to quality, innovation, and creating unforgettable experiences for every client.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-display font-bold gradient-text mb-4">
                            Why Choose Us
                        </h2>
                        <p className="text-luxury-ivory/70 text-lg">
                            What sets us apart in the world of luxury wedding fashion
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: '👑',
                                title: 'Royal Experience',
                                description: 'Personalized consultation and premium service that makes you feel like royalty',
                            },
                            {
                                icon: '🎨',
                                title: 'Custom Designs',
                                description: 'Bespoke outfits tailored to your unique style and preferences',
                            },
                            {
                                icon: '💎',
                                title: 'Premium Quality',
                                description: 'Only the finest fabrics and materials sourced from around the world',
                            },
                            {
                                icon: '🪡',
                                title: 'Master Craftsmanship',
                                description: 'Decades of tailoring expertise in every stitch',
                            },
                            {
                                icon: '⚡',
                                title: 'Timely Delivery',
                                description: 'We understand deadlines and ensure your outfit is ready on time',
                            },
                            {
                                icon: '🌟',
                                title: 'After-Sales Support',
                                description: 'Complimentary alterations and care guidance for your outfit',
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-xl p-6 hover:bg-luxury-green/10 transition-colors"
                            >
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="text-xl font-display font-bold text-luxury-ivory mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-luxury-ivory/70">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
