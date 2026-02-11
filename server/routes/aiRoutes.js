import express from 'express';
import { generateArticle,removeBackground, generateBlogTitle, resumeReview, getCreations } from '../controllers/aicontroller.js';
import { upload } from '../configs/multer.js';

const aiRouter = express.Router();

aiRouter.post('/generate-article',generateArticle)
aiRouter.post('/generate-blog-title',generateBlogTitle)
aiRouter.post('/resume-review',upload.single('resume') ,resumeReview)
aiRouter.post('/remove-bg',upload.single('image'),removeBackground)
aiRouter.get("/creations", getCreations);

export default aiRouter