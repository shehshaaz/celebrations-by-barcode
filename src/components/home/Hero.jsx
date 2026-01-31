import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/video/barcode.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-luxury-black/70"></div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-black/50 via-luxury-green/20 to-luxury-black/50"></div>
            </div>

            {/* Floating elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-10 w-32 h-32 bg-luxury-gold/10 rounded-full blur-3xl"
            />
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-10 w-40 h-40 bg-luxury-green/10 rounded-full blur-3xl"
            />

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">


                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-bold gradient-text mb-6 leading-tight"
                >
                    Celebrations by Barcode
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-3xl font-serif text-luxury-ivory/90 mb-12 max-w-3xl mx-auto"
                >
                    Tailored Elegance for Grand Celebrations
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <Link to="/branches">
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(67, 98, 65, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            className="luxury-btn bg-luxury-green text-luxury-ivory px-10 py-4 rounded-full font-semibold text-lg shadow-2xl"
                        >
                            Book a Consultation
                        </motion.button>
                    </Link>
                    <Link to="/collections">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="luxury-btn glass text-luxury-ivory px-10 py-4 rounded-full font-semibold text-lg border border-luxury-gold/30"
                        >
                            Explore Collections
                        </motion.button>
                    </Link>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                >

                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
