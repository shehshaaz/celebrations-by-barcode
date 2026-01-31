import { motion } from 'framer-motion';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Arjun Mehta',
            occasion: 'Wedding',
            rating: 5,
            text: 'The sherwani I got from Celebrations by Barcode was absolutely stunning. The craftsmanship and attention to detail were exceptional. I felt like royalty on my wedding day!',
            location: 'Bangalore',
        },
        {
            name: 'Rahul Sharma',
            occasion: 'Reception',
            rating: 5,
            text: 'Outstanding service and premium quality. The team understood exactly what I wanted and delivered beyond my expectations. Highly recommend for anyone looking for luxury wedding wear.',
            location: 'Kochi',
        },
        {
            name: 'Vikram Patel',
            occasion: 'Engagement',
            rating: 5,
            text: 'From consultation to final fitting, everything was perfect. The designer suit I ordered was tailored to perfection. Thank you for making my special day even more memorable!',
            location: 'Kozhikode',
        },
    ];

    return (
        <section className="section-padding bg-gradient-to-b from-luxury-green/5 to-luxury-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-6 py-2 glass rounded-full text-luxury-gold text-sm font-medium mb-4">
                        Testimonials
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-luxury-ivory/70 text-lg max-w-2xl mx-auto">
                        Don't just take our word for it - hear from grooms who experienced luxury tailoring
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass rounded-2xl p-8 hover:bg-luxury-green/10 transition-all duration-300"
                        >
                            {/* Stars */}
                            <div className="flex mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-5 h-5 text-luxury-gold fill-current"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-luxury-ivory/80 mb-6 leading-relaxed italic">
                                "{testimonial.text}"
                            </p>

                            {/* Author */}
                            <div className="border-t border-luxury-gold/20 pt-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-semibold text-luxury-ivory">
                                            {testimonial.name}
                                        </h4>
                                        <p className="text-luxury-ivory/60 text-sm">
                                            {testimonial.occasion} • {testimonial.location}
                                        </p>
                                    </div>
                                    <div className="text-4xl opacity-20">💬</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {[
                        { icon: '✅', text: 'Premium Quality' },
                        { icon: '⚡', text: 'Fast Delivery' },
                        { icon: '🎯', text: 'Perfect Fit' },
                        { icon: '💯', text: '100% Satisfaction' },
                    ].map((item, index) => (
                        <motion.div
                            key={item.text}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass rounded-xl p-6 text-center"
                        >
                            <div className="text-4xl mb-2">{item.icon}</div>
                            <div className="text-luxury-ivory/80 text-sm font-medium">
                                {item.text}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
