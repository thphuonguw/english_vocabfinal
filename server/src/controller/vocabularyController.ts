import { Request, Response } from 'express';
import Vocabulary from '../models/Vocabulary';
import { asyncHandler } from '../middleware/errorHandler';

// Vocabulary controller for CRUD operations

/**
 * @swagger
 * /api/vocabulary:
 *   get:
 *     summary: Get all vocabulary words with pagination and filters
 *     tags: [Vocabulary]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: CEFR_level
 *         schema:
 *           type: string
 *           enum: [A1, A2, B1, B2, C1, C2]
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vocabulary words retrieved successfully
 */
export const getAllVocabulary = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const skip = (page - 1) * limit;

  const { CEFR_level, search } = req.query;

  // Build filter object
  const filter: any = {};

  if (CEFR_level) {
    filter.CEFR_level = CEFR_level;
  }

  if (search) {
    filter.$or = [
      { word: { $regex: search, $options: 'i' } },
      { meaning: { $regex: search, $options: 'i' } },
      { example: { $regex: search, $options: 'i' } }
    ];
  }

  const [vocabulary, total] = await Promise.all([
    Vocabulary.find(filter)
      .sort({ word: 1 })
      .skip(skip)
      .limit(limit),
    Vocabulary.countDocuments(filter)
  ]);

  const totalPages = Math.ceil(total / limit);

  res.json({
    success: true,
    data: {
      vocabulary,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    }
  });
});

/**
 * @swagger
 * /api/vocabulary/{id}:
 *   get:
 *     summary: Get vocabulary word by ID
 *     tags: [Vocabulary]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vocabulary word retrieved successfully
 *       404:
 *         description: Vocabulary word not found
 */
export const getVocabularyById = asyncHandler(async (req: Request, res: Response) => {
  const vocabulary = await Vocabulary.findById(req.params.id);

  if (!vocabulary) {
    return res.status(404).json({
      success: false,
      message: 'Vocabulary word not found'
    });
  }

  res.json({
    success: true,
    data: { vocabulary }
  });
});

/**
 * @swagger
 * /api/vocabulary:
 *   post:
 *     summary: Create new vocabulary word
 *     tags: [Vocabulary]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - word
 *               - meaning
 *               - CEFR_level
 *             properties:
 *               word:
 *                 type: string
 *               meaning:
 *                 type: string
 *               example:
 *                 type: string
 *               CEFR_level:
 *                 type: string
 *                 enum: [A1, A2, B1, B2, C1, C2]
 *               pronunciation:
 *                 type: string
 *               related_words:
 *                 type: string
 *               audio_url:
 *                 type: string
 *     responses:
 *       201:
 *         description: Vocabulary word created successfully
 *       400:
 *         description: Validation error
 */
export const createVocabulary = asyncHandler(async (req: Request, res: Response) => {
  const vocabulary = await Vocabulary.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Vocabulary word created successfully',
    data: { vocabulary }
  });
});

/**
 * @swagger
 * /api/vocabulary/{id}:
 *   put:
 *     summary: Update vocabulary word
 *     tags: [Vocabulary]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               word:
 *                 type: string
 *               meaning:
 *                 type: string
 *               example:
 *                 type: string
 *               CEFR_level:
 *                 type: string
 *               pronunciation:
 *                 type: string
 *               related_words:
 *                 type: string
 *               audio_url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Vocabulary word updated successfully
 *       404:
 *         description: Vocabulary word not found
 */
export const updateVocabulary = asyncHandler(async (req: Request, res: Response) => {
  const vocabulary = await Vocabulary.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!vocabulary) {
    return res.status(404).json({
      success: false,
      message: 'Vocabulary word not found'
    });
  }

  res.json({
    success: true,
    message: 'Vocabulary word updated successfully',
    data: { vocabulary }
  });
});

/**
 * @swagger
 * /api/vocabulary/{id}:
 *   delete:
 *     summary: Delete vocabulary word
 *     tags: [Vocabulary]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vocabulary word deleted successfully
 *       404:
 *         description: Vocabulary word not found
 */
export const deleteVocabulary = asyncHandler(async (req: Request, res: Response) => {
  const vocabulary = await Vocabulary.findByIdAndDelete(req.params.id);

  if (!vocabulary) {
    return res.status(404).json({
      success: false,
      message: 'Vocabulary word not found'
    });
  }

  res.json({
    success: true,
    message: 'Vocabulary word deleted successfully'
  });
});

/**
 * @swagger
 * /api/vocabulary/categories:
 *   get:
 *     summary: Get all vocabulary categories
 *     tags: [Vocabulary]
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 */
export const getCategories = asyncHandler(async (req: Request, res: Response) => {
  const categories = await Vocabulary.distinct('CEFR_level');

  res.json({
    success: true,
    data: { categories }
  });
});

/**
 * @swagger
 * /api/vocabulary/random:
 *   get:
 *     summary: Get random vocabulary words
 *     tags: [Vocabulary]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: CEFR_level
 *         schema:
 *           type: string
 *           enum: [A1, A2, B1, B2, C1, C2]
 *     responses:
 *       200:
 *         description: Random vocabulary words retrieved successfully
 */
export const getRandomVocabulary = asyncHandler(async (req: Request, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 10;
  const { CEFR_level } = req.query;

  const filter: any = {};
  if (CEFR_level) {
    filter.CEFR_level = CEFR_level;
  }

  const vocabulary = await Vocabulary.aggregate([
    { $match: filter },
    { $sample: { size: limit } }
  ]);

  res.json({
    success: true,
    data: { vocabulary }
  });
}); 