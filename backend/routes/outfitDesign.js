import express from 'express';
import OutfitDesign from '../models/OutfitDesign.js';

const router = express.Router();

// POST - Create new outfit design
router.post('/', async (req, res) => {
    try {
        const { occasion, outfitType, fabric, color, stylingOptions } = req.body;

        // Validation
        if (!occasion || !outfitType || !fabric || !color) {
            return res.status(400).json({
                success: false,
                message: 'Occasion, outfit type, fabric, and color are required',
            });
        }

        // Create outfit design
        const outfitDesign = new OutfitDesign({
            occasion,
            outfitType,
            fabric,
            color,
            stylingOptions: stylingOptions || [],
        });

        await outfitDesign.save();

        res.status(201).json({
            success: true,
            message: 'Outfit design saved successfully',
            data: outfitDesign,
        });
    } catch (error) {
        console.error('Error creating outfit design:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save outfit design',
            error: error.message,
        });
    }
});

// GET - Get all outfit designs (for admin)
router.get('/', async (req, res) => {
    try {
        const { status, occasion, outfitType } = req.query;

        const filter = {};
        if (status) filter.status = status;
        if (occasion) filter.occasion = occasion;
        if (outfitType) filter.outfitType = outfitType;

        const designs = await OutfitDesign.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: designs.length,
            data: designs,
        });
    } catch (error) {
        console.error('Error fetching outfit designs:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch outfit designs',
            error: error.message,
        });
    }
});

// GET - Get single outfit design by ID
router.get('/:id', async (req, res) => {
    try {
        const design = await OutfitDesign.findById(req.params.id);

        if (!design) {
            return res.status(404).json({
                success: false,
                message: 'Outfit design not found',
            });
        }

        res.status(200).json({
            success: true,
            data: design,
        });
    } catch (error) {
        console.error('Error fetching outfit design:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch outfit design',
            error: error.message,
        });
    }
});

// PUT - Update outfit design status
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;

        const design = await OutfitDesign.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!design) {
            return res.status(404).json({
                success: false,
                message: 'Outfit design not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Outfit design updated successfully',
            data: design,
        });
    } catch (error) {
        console.error('Error updating outfit design:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update outfit design',
            error: error.message,
        });
    }
});

// DELETE - Delete outfit design
router.delete('/:id', async (req, res) => {
    try {
        const design = await OutfitDesign.findByIdAndDelete(req.params.id);

        if (!design) {
            return res.status(404).json({
                success: false,
                message: 'Outfit design not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Outfit design deleted successfully',
        });
    } catch (error) {
        console.error('Error deleting outfit design:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete outfit design',
            error: error.message,
        });
    }
});

export default router;
