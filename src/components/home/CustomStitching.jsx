import { motion } from 'framer-motion';

const CustomStitching = () => {
    const steps = [
        {
            number: '01',
            title: 'Personal Consultation',
            description: 'Meet with our expert designers to discuss your vision, occasion, and style preferences',
            icon: '💬',
        },
        {
            number: '02',
            title: 'Fabric & Design Selection',
            description: 'Choose from our premium collection of fabrics and explore custom design options',
            icon: '🎨',
        },
        {
            number: '03',
            title: 'Precision Measurements',
            description: 'Our master tailors take detailed measurements to ensure a perfect fit',
            icon: '📏',
        },
        {
            number: '04',
            title: 'Trial & Refinement',
            description: 'Try on your outfit and make any necessary adjustments for perfection',
            icon: '✂️',
        },
        {
            number: '05',
            title: 'Final Delivery',
            description: 'Receive your masterpiece, ready to make you look royal on your special day',
            icon: '🎁',
        },
    ];

    return (
        <section className="section-padding bg-gradient-to-b from-luxury-black to-luxury-green/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-6 py-2 glass rounded-full text-luxury-gold text-sm font-medium mb-4">
                        Our Process
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                        Custom Stitching Journey
                    </h2>
                    <p className="text-luxury-ivory/70 text-lg max-w-2xl mx-auto">
                        From consultation to delivery, experience a seamless journey to your perfect outfit
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line for mobile */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-luxury-gold via-luxury-green to-luxury-gold md:hidden" />

                    {/* Horizontal line for desktop */}
                    <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-luxury-gold via-luxury-green to-luxury-gold transform -translate-y-1/2" />

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative"
                            >
                                {/* Mobile timeline item */}
                                <div className="md:hidden timeline-item pl-16">
                                    <div className="glass rounded-xl p-6 hover:bg-luxury-green/10 transition-colors">
                                        <div className="text-4xl mb-4">{step.icon}</div>
                                        <div className="text-luxury-gold font-bold text-sm mb-2">
                                            STEP {step.number}
                                        </div>
                                        <h3 className="text-xl font-display font-bold text-luxury-ivory mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-luxury-ivory/70 text-sm">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Desktop timeline item */}
                                <div className="hidden md:block">
                                    <div className="flex flex-col items-center">
                                        {/* Icon circle */}
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            className="relative z-10 w-20 h-20 rounded-full glass flex items-center justify-center text-3xl mb-6 border-4 border-luxury-black"
                                        >
                                            {step.icon}
                                        </motion.div>

                                        {/* Content card */}
                                        <div className="glass rounded-xl p-6 hover:bg-luxury-green/10 transition-colors w-full">
                                            <div className="text-luxury-gold font-bold text-sm mb-2 text-center">
                                                STEP {step.number}
                                            </div>
                                            <h3 className="text-lg font-display font-bold text-luxury-ivory mb-2 text-center">
                                                {step.title}
                                            </h3>
                                            <p className="text-luxury-ivory/70 text-sm text-center">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <p className="text-luxury-ivory/80 mb-6">
                        Ready to begin your custom tailoring journey?
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="luxury-btn bg-luxury-green text-luxury-ivory px-8 py-4 rounded-full font-semibold"
                    >
                        Start Your Journey
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default CustomStitching;
