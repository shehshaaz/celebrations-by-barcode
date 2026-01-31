import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const KochiBanner = () => {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] py-20 md:py-32">
            {/* Decorative Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Gradient Glow Effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-luxury-gold/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-luxury-green/10 rounded-full blur-[120px]"></div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Side - Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-center lg:text-left"
                    >
                        {/* Decorative Line */}
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100px' }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="h-[2px] bg-gradient-to-r from-luxury-gold to-transparent mb-8 mx-auto lg:mx-0"
                        ></motion.div>

                        {/* Main Heading */}
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
                        >
                            <span className="block text-luxury-ivory">Kochi,</span>
                            <span className="block gradient-text">Get Ready</span>
                        </motion.h2>

                        {/* Quote */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="text-xl md:text-2xl text-luxury-ivory/80 font-serif italic mb-8 leading-relaxed"
                        >
                            "Where Royal Grooming Meets Kochi."
                        </motion.p>

                        {/* Highlight Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="inline-block mb-8"
                        >
                            <div className="glass px-8 py-4 rounded-full border-2 border-luxury-gold/30">
                                <p className="text-luxury-gold font-semibold text-lg md:text-xl">
                                    New Branch Opening Soon
                                </p>
                            </div>
                        </motion.div>

                        {/* Brand Signature */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="mb-8"
                        >
                            <p className="text-luxury-ivory/60 text-sm uppercase tracking-[0.3em] mb-2">
                                Presented by
                            </p>
                            <h3 className="text-2xl md:text-3xl font-display font-bold gradient-text">
                                Celebrations by Barcode
                            </h3>
                        </motion.div>

                        {/* CTA Button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 1 }}
                        >
                            <Link to="/branches">
                                <motion.button
                                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(212, 175, 55, 0.3)" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="luxury-btn bg-luxury-gold text-luxury-black px-10 py-4 rounded-full font-bold text-lg shadow-2xl"
                                >
                                    Notify Me
                                </motion.button>
                            </Link>
                        </motion.div>

                        {/* Decorative Line */}
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100px' }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 1.2 }}
                            className="h-[2px] bg-gradient-to-r from-transparent to-luxury-gold mt-8 mx-auto lg:mx-0"
                        ></motion.div>
                    </motion.div>

                    {/* Right Side - Visual Element */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative hidden lg:block"
                    >
                        {/* Decorative Frame */}
                        <div className="relative">
                            {/* Golden Border Frame */}
                            <div className="absolute inset-0 border-2 border-luxury-gold/30 rounded-2xl transform rotate-3"></div>
                            <div className="absolute inset-0 border-2 border-luxury-gold/20 rounded-2xl transform -rotate-3"></div>

                            {/* Image Placeholder with Gradient */}
                            <div className="relative glass rounded-2xl overflow-hidden aspect-[3/4] border border-luxury-gold/20">
                                {/* Gradient Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-luxury-green/30 via-luxury-black to-luxury-gold/30"></div>

                                {/* Silhouette Effect */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-9xl opacity-20">👔</div>
                                </div>

                                {/* Overlay Text */}
                                <div className="absolute inset-0 flex items-end p-8">
                                    <div className="glass p-6 rounded-xl w-full">
                                        <p className="text-luxury-gold text-sm uppercase tracking-wider mb-2">
                                            Coming Soon
                                        </p>
                                        <p className="text-luxury-ivory text-xl font-display font-bold">
                                            Kochi Branch
                                        </p>
                                        <p className="text-luxury-ivory/70 text-sm mt-2">
                                            Luxury Tailoring. Iconic Style.
                                        </p>
                                    </div>
                                </div>

                                {/* Decorative Corner Elements */}
                                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-luxury-gold/50"></div>
                                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-luxury-gold/50"></div>
                                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-luxury-gold/50"></div>
                                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-luxury-gold/50"></div>
                            </div>
                        </div>

                        {/* Floating Accent Elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-8 -right-8 w-24 h-24 bg-luxury-gold/20 rounded-full blur-2xl"
                        ></motion.div>
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-8 -left-8 w-32 h-32 bg-luxury-green/20 rounded-full blur-2xl"
                        ></motion.div>
                    </motion.div>
                </div>

                {/* Bottom Decorative Element */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 1.4 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-flex items-center space-x-4 text-luxury-ivory/40 text-sm">
                        <div className="h-[1px] w-16 bg-luxury-gold/30"></div>
                        <span className="uppercase tracking-widest">Crafting Celebrations, Now Closer to You</span>
                        <div className="h-[1px] w-16 bg-luxury-gold/30"></div>
                    </div>
                </motion.div>
            </div>

            {/* Ambient Light Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-luxury-gold/5 pointer-events-none"></div>
        </section>
    );
};

export default KochiBanner;
