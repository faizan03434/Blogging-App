import { body, validationResult } from 'express-validator';
import Post from '../models/Post.js';

export const validatePost = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').trim().notEmpty().withMessage('Content is required')
];

export async function createPost(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { title, content, status = 'published' } = req.body;
  const post = await Post.create({ title, content, status, author: req.user.id });
  await post.populate('author', 'name email');
  res.status(201).json({ message: 'Post created', data: post });
}

export async function listPosts(req, res) {
  const posts = await Post.find({ status: 'published' })
    .sort({ createdAt: -1 })
    .populate('author', 'name email');
  res.json(posts);
}

export async function myPosts(req, res) {
  const posts = await Post.find({ author: req.user.id }).sort({ createdAt: -1 });
  res.json(posts);
}

export async function getPost(req, res) {
  const post = await Post.findById(req.params.id).populate('author', 'name email');
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
}

export async function updatePost(req, res) {
  const { id } = req.params;
  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (String(post.author) !== String(req.user.id) && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Forbidden' });

  const { title, content, status } = req.body;
  if (title) post.title = title;
  if (content) post.content = content;
  if (status) post.status = status;

  const updated = await post.save();
  res.json({ message: 'Post updated', data: updated });
}

export async function deletePost(req, res) {
  const { id } = req.params;
  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (String(post.author) !== String(req.user.id) && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Forbidden' });

  await post.deleteOne();
  res.json({ message: 'Post deleted' });
}
