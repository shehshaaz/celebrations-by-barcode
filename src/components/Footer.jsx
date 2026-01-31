import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        'Quick Links': [
            { name: 'Home', path: '/' },
            { name: 'Collections', path: '/collections' },
            { name: 'Design Your Outfit', path: '/design-outfit' },
            { name: 'Our Branches', path: '/branches' },
            { name: 'About Us', path: '/about' },
        ],
        'Collections': [
            { name: 'Sherwani', path: '/collections#sherwani' },
            { name: 'Designer Suits', path: '/collections#suits' },
            { name: 'Kurtha Sets', path: '/collections#kurtha' },
            { name: 'Waistcoats', path: '/collections#waistcoats' },
            { name: 'Jodhpuri', path: '/collections#jodhpuri' },
        ],
    };

    const socialLinks = [
        { name: 'Instagram', icon: '📷', url: '#' },
        { name: 'Facebook', icon: '👥', url: '#' },
        { name: 'WhatsApp', icon: '💬', url: '#' },
    ];

    return (
        <footer className="bg-black border-t border-luxury-green/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-display font-bold gradient-text">
                            Celebrations by Barcode
                        </h3>
                        <p className="text-luxury-ivory/70 text-sm leading-relaxed">
                            Tailored Elegance for Grand Celebrations. Redefining men's wedding fashion with heritage craftsmanship and modern luxury.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.url}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-xl hover:bg-luxury-green/20 transition-colors"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links Sections */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title} className="space-y-4">
                            <h4 className="text-lg font-semibold text-luxury-gold">{title}</h4>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className="text-luxury-ivory/70 hover:text-luxury-gold transition-colors text-sm luxury-underline"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact Section */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-luxury-gold">Contact Us</h4>
                        <div className="space-y-3 text-sm text-luxury-ivory/70">
                            <p className="flex items-start space-x-2">
                                <span>📍</span>
                                <span>Sriram Arcade, IC Bhandary Rd <br />kasaragod, Kerala – 671121</span>
                            </p>
                            <p className="flex items-center space-x-2">
                                <span>📞</span>
                                <span>+91 1234567890</span>
                            </p>
                            <p className="flex items-center space-x-2">
                                <span>✉️</span>
                                <span>info@celebrationsbybarcode.com</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-luxury-green/20">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-luxury-ivory/50 text-sm">
                            © {currentYear} Celebrations by Barcode. All rights reserved.
                        </p>
                        <div className="flex space-x-6 text-sm">
                            <a href="#" className="text-luxury-ivory/50 hover:text-luxury-gold transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-luxury-ivory/50 hover:text-luxury-gold transition-colors">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
