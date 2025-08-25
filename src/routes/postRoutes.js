import { Router } from 'express';
import { createPost, deletePost, getPost, listPosts, myPosts, updatePost, validatePost } from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

// Public
router.get('/', listPosts);
router.get('/:id', getPost);

// Private
router.get('/me/list', protect, myPosts);
router.post('/', protect, validatePost, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

export default router;
