import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const DesignOutfit = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        occasion: '',
        outfitType: '',
        fabric: '',
        color: '',
        stylingOptions: [],
    });

    const steps = [
        { number: 1, title: 'Select Occasion' },
        { number: 2, title: 'Choose Outfit Type' },
        { number: 3, title: 'Select Fabric' },
        { number: 4, title: 'Choose Color' },
        { number: 5, title: 'Styling Options' },
        { number: 6, title: 'Summary' },
    ];

    const options = {
        occasions: [
            { value: 'wedding', label: 'Wedding', icon: '💍' },
            { value: 'reception', label: 'Reception', icon: '🎊' },
            { value: 'engagement', label: 'Engagement', icon: '💐' },
            { value: 'festive', label: 'Festive', icon: '🎉' },
        ],
        outfitTypes: [
            { value: 'sherwani', label: 'Sherwani', icon: '👑' },
            { value: 'suit', label: 'Designer Suit', icon: '🎩' },
            { value: 'kurtha', label: 'Kurtha Set', icon: '✨' },
            { value: 'waistcoat', label: 'Waistcoat', icon: '🎯' },
            { value: 'jodhpuri', label: 'Jodhpuri', icon: '⚜️' },
        ],
        fabrics: [
            { value: 'silk', label: 'Pure Silk', icon: '🧵' },
            { value: 'brocade', label: 'Brocade', icon: '✨' },
            { value: 'velvet', label: 'Velvet', icon: '💎' },
            { value: 'cotton', label: 'Premium Cotton', icon: '🌿' },
            { value: 'linen', label: 'Linen', icon: '🍃' },
        ],
        colors: [
            { value: 'ivory', label: 'Ivory', hex: '#F5F5DC' },
            { value: 'gold', label: 'Gold', hex: '#D4AF37' },
            { value: 'maroon', label: 'Maroon', hex: '#800000' },
            { value: 'navy', label: 'Navy Blue', hex: '#000080' },
            { value: 'emerald', label: 'Emerald Green', hex: '#436241' },
            { value: 'black', label: 'Black', hex: '#000000' },
        ],
        stylingOptions: [
            { value: 'embroidery', label: 'Hand Embroidery', icon: '🪡' },
            { value: 'buttons', label: 'Designer Buttons', icon: '⭐' },
            { value: 'collar', label: 'Custom Collar', icon: '👔' },
            { value: 'pockets', label: 'Embellished Pockets', icon: '💼' },
        ],
    };

    const handleSelect = (field, value) => {
        if (field === 'stylingOptions') {
            const newOptions = formData.stylingOptions.includes(value)
                ? formData.stylingOptions.filter((opt) => opt !== value)
                : [...formData.stylingOptions, value];
            setFormData({ ...formData, stylingOptions: newOptions });
        } else {
            setFormData({ ...formData, [field]: value });
        }
    };

    const handleNext = () => {
        if (currentStep < 6) setCurrentStep(currentStep + 1);
    };

    const handlePrevious = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleSubmit = async () => {
        try {
            await axios.post('http://localhost:5000/api/design-outfit', formData);
            alert('Your design has been saved! Our team will contact you soon.');
            // Reset form
            setFormData({
                occasion: '',
                outfitType: '',
                fabric: '',
                color: '',
                stylingOptions: [],
            });
            setCurrentStep(1);
        } catch (error) {
            console.error('Error saving design:', error);
            alert('There was an error saving your design. Please try again.');
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {options.occasions.map((option) => (
                            <motion.button
                                key={option.value}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSelect('occasion', option.value)}
                                className={`glass p-6 rounded-xl text-left transition-all ${formData.occasion === option.value
                                        ? 'bg-luxury-green/30 border-2 border-luxury-gold'
                                        : 'border border-luxury-gold/20'
                                    }`}
                            >
                                <div className="text-4xl mb-2">{option.icon}</div>
                                <div className="text-luxury-ivory font-semibold">{option.label}</div>
                            </motion.button>
                        ))}
                    </div>
                );

            case 2:
                return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {options.outfitTypes.map((option) => (
                            <motion.button
                                key={option.value}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSelect('outfitType', option.value)}
                                className={`glass p-6 rounded-xl text-left transition-all ${formData.outfitType === option.value
                                        ? 'bg-luxury-green/30 border-2 border-luxury-gold'
                                        : 'border border-luxury-gold/20'
                                    }`}
                            >
                                <div className="text-4xl mb-2">{option.icon}</div>
                                <div className="text-luxury-ivory font-semibold">{option.label}</div>
                            </motion.button>
                        ))}
                    </div>
                );

            case 3:
                return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {options.fabrics.map((option) => (
                            <motion.button
                                key={option.value}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSelect('fabric', option.value)}
                                className={`glass p-6 rounded-xl text-left transition-all ${formData.fabric === option.value
                                        ? 'bg-luxury-green/30 border-2 border-luxury-gold'
                                        : 'border border-luxury-gold/20'
                                    }`}
                            >
                                <div className="text-4xl mb-2">{option.icon}</div>
                                <div className="text-luxury-ivory font-semibold">{option.label}</div>
                            </motion.button>
                        ))}
                    </div>
                );

            case 4:
                return (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {options.colors.map((option) => (
                            <motion.button
                                key={option.value}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSelect('color', option.value)}
                                className={`glass p-6 rounded-xl text-center transition-all ${formData.color === option.value
                                        ? 'bg-luxury-green/30 border-2 border-luxury-gold'
                                        : 'border border-luxury-gold/20'
                                    }`}
                            >
                                <div
                                    className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-luxury-ivory/20"
                                    style={{ backgroundColor: option.hex }}
                                />
                                <div className="text-luxury-ivory font-semibold text-sm">{option.label}</div>
                            </motion.button>
                        ))}
                    </div>
                );

            case 5:
                return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {options.stylingOptions.map((option) => (
                            <motion.button
                                key={option.value}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSelect('stylingOptions', option.value)}
                                className={`glass p-6 rounded-xl text-left transition-all ${formData.stylingOptions.includes(option.value)
                                        ? 'bg-luxury-green/30 border-2 border-luxury-gold'
                                        : 'border border-luxury-gold/20'
                                    }`}
                            >
                                <div className="text-4xl mb-2">{option.icon}</div>
                                <div className="text-luxury-ivory font-semibold">{option.label}</div>
                            </motion.button>
                        ))}
                    </div>
                );

            case 6:
                return (
                    <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-display font-bold gradient-text mb-6">
                            Your Design Summary
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-luxury-gold/20 pb-3">
                                <span className="text-luxury-ivory/70">Occasion:</span>
                                <span className="text-luxury-ivory font-semibold capitalize">{formData.occasion}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-luxury-gold/20 pb-3">
                                <span className="text-luxury-ivory/70">Outfit Type:</span>
                                <span className="text-luxury-ivory font-semibold capitalize">{formData.outfitType}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-luxury-gold/20 pb-3">
                                <span className="text-luxury-ivory/70">Fabric:</span>
                                <span className="text-luxury-ivory font-semibold capitalize">{formData.fabric}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-luxury-gold/20 pb-3">
                                <span className="text-luxury-ivory/70">Color:</span>
                                <span className="text-luxury-ivory font-semibold capitalize">{formData.color}</span>
                            </div>
                            <div className="flex justify-between items-start border-b border-luxury-gold/20 pb-3">
                                <span className="text-luxury-ivory/70">Styling Options:</span>
                                <span className="text-luxury-ivory font-semibold capitalize text-right">
                                    {formData.stylingOptions.join(', ') || 'None'}
                                </span>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="pt-20 min-h-screen bg-luxury-black">
            <section className="section-padding">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <span className="inline-block px-6 py-2 glass rounded-full text-luxury-gold text-sm font-medium mb-6">
                            Interactive Design Tool
                        </span>
                        <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                            Design Your Perfect Outfit
                        </h1>
                        <p className="text-luxury-ivory/80 text-lg max-w-2xl mx-auto">
                            Create your dream wedding attire in just a few simple steps
                        </p>
                    </motion.div>

                    {/* Progress Steps */}
                    <div className="mb-12">
                        <div className="flex justify-between items-center max-w-4xl mx-auto">
                            {steps.map((step, index) => (
                                <div key={step.number} className="flex items-center flex-1">
                                    <div className="flex flex-col items-center flex-1">
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${currentStep >= step.number
                                                    ? 'bg-luxury-green text-luxury-ivory'
                                                    : 'glass text-luxury-ivory/50'
                                                }`}
                                        >
                                            {step.number}
                                        </div>
                                        <div
                                            className={`text-xs mt-2 hidden md:block ${currentStep >= step.number ? 'text-luxury-ivory' : 'text-luxury-ivory/50'
                                                }`}
                                        >
                                            {step.title}
                                        </div>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div
                                            className={`h-0.5 flex-1 transition-all ${currentStep > step.number ? 'bg-luxury-green' : 'bg-luxury-ivory/20'
                                                }`}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Step Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="mb-12"
                        >
                            <h2 className="text-2xl font-display font-bold text-luxury-ivory mb-6 text-center">
                                {steps[currentStep - 1].title}
                            </h2>
                            {renderStepContent()}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between max-w-4xl mx-auto">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handlePrevious}
                            disabled={currentStep === 1}
                            className={`luxury-btn px-8 py-3 rounded-full font-semibold ${currentStep === 1
                                    ? 'glass text-luxury-ivory/30 cursor-not-allowed'
                                    : 'glass text-luxury-ivory border border-luxury-gold/30'
                                }`}
                        >
                            Previous
                        </motion.button>

                        {currentStep < 6 ? (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleNext}
                                className="luxury-btn bg-luxury-green text-luxury-ivory px-8 py-3 rounded-full font-semibold"
                            >
                                Next
                            </motion.button>
                        ) : (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleSubmit}
                                className="luxury-btn bg-luxury-gold text-luxury-black px-8 py-3 rounded-full font-semibold"
                            >
                                Proceed to Consultation
                            </motion.button>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DesignOutfit;
