import mongoose from 'mongoose';

const outfitDesignSchema = new mongoose.Schema(
    {
        occasion: {
            type: String,
            required: [true, 'Occasion is required'],
        },
        outfitType: {
            type: String,
            required: [true, 'Outfit type is required'],
        },
        fabric: {
            type: String,
            required: [true, 'Fabric is required'],
        },
        color: {
            type: String,
            required: [true, 'Color is required'],
        },
        stylingOptions: {
            type: [String],
            default: [],
        },
        status: {
            type: String,
            enum: ['draft', 'submitted', 'in-progress', 'completed'],
            default: 'submitted',
        },
    },
    {
        timestamps: true,
    }
);

const OutfitDesign = mongoose.model('OutfitDesign', outfitDesignSchema);

export default OutfitDesign;
