import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import Collections from '../components/home/Collections';
import KochiBanner from '../components/home/KochiBanner';
import CustomStitching from '../components/home/CustomStitching';
import BrandStory from '../components/home/BrandStory';
import Testimonials from '../components/home/Testimonials';

const Home = () => {
    return (
        <div className="pt-20">
            <Hero />
            <Collections />
            <KochiBanner />
            <CustomStitching />
            <BrandStory />
            <Testimonials />

            {/* CTA Section */}
            <section className="section-padding bg-gradient-to-r from-luxury-green/20 to-luxury-black">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-display font-bold gradient-text mb-6"
                    >
                        Ready to Create Your Perfect Look?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-luxury-ivory/80 text-lg mb-8"
                    >
                        Book a consultation with our expert designers and experience luxury tailoring at its finest.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link to="/branches">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="luxury-btn bg-luxury-green text-luxury-ivory px-8 py-4 rounded-full font-semibold text-lg shadow-lg"
                            >
                                Book Consultation
                            </motion.button>
                        </Link>
                        <Link to="/design-outfit">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="luxury-btn glass text-luxury-ivory px-8 py-4 rounded-full font-semibold text-lg"
                            >
                                Design Your Outfit
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
