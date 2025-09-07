import express from 'express';
import { 
  getAllVocabulary, 
  getVocabularyById, 
  createVocabulary, 
  updateVocabulary, 
  deleteVocabulary,
  getCategories,
  getRandomVocabulary
} from '../controller/vocabularyController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Public routes
router.get('/', getAllVocabulary);
router.get('/categories', getCategories);
router.get('/random', getRandomVocabulary);
router.get('/:id', getVocabularyById);

// Protected routes (admin only)
router.post('/', authenticateToken, createVocabulary);
router.put('/:id', authenticateToken, updateVocabulary);
router.delete('/:id', authenticateToken, deleteVocabulary);

export default router; 