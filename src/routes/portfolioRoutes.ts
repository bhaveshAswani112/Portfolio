import { Router } from 'express';
import type { Request, Response } from 'express';
import {
  getPersonalInfo,
  getSkills,
  getExperience,
  getEducation,
  getProjects,
  getContact
} from '../controllers/portfolioController.js';

const router = Router();

/**
 * @swagger
 * /api/about:
 *   get:
 *     summary: Get personal information
 *     tags: [Portfolio]
 *     responses:
 *       200:
 *         description: Personal information retrieved successfully
 */
router.get('/about', getPersonalInfo);

/**
 * @swagger
 * /api/skills:
 *   get:
 *     summary: Get skills information
 *     tags: [Portfolio]
 *     responses:
 *       200:
 *         description: Skills information retrieved successfully
 */
router.get('/skills', getSkills);

/**
 * @swagger
 * /api/experience:
 *   get:
 *     summary: Get experience information
 *     tags: [Portfolio]
 *     responses:
 *       200:
 *         description: Experience information retrieved successfully
 */
router.get('/experience', getExperience);

/**
 * @swagger
 * /api/education:
 *   get:
 *     summary: Get education information
 *     tags: [Portfolio]
 *     responses:
 *       200:
 *         description: Education information retrieved successfully
 */
router.get('/education', getEducation);

/**
 * @swagger
 * /api/projects:
 *   get:
 *     summary: Get projects information
 *     tags: [Portfolio]
 *     responses:
 *       200:
 *         description: Projects information retrieved successfully
 */
router.get('/projects', getProjects);

/**
 * @swagger
 * /api/contact:
 *   get:
 *     summary: Get contact information
 *     tags: [Portfolio]
 *     responses:
 *       200:
 *         description: Contact information retrieved successfully
 */
router.get('/contact', getContact);

export default router;