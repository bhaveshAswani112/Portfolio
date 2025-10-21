import type { Request, Response } from 'express';
import { personalInfo, skills, experience, education, projects, contact } from '../data/portfolio.js';

export const getPersonalInfo = (req: Request, res: Response) => {
  res.json(personalInfo);
};

export const getSkills = (req: Request, res: Response) => {
  res.json(skills);
};

export const getExperience = (req: Request, res: Response) => {
  res.json(experience);
};

export const getEducation = (req: Request, res: Response) => {
  res.json(education);
};

export const getProjects = (req: Request, res: Response) => {
  res.json(projects);
};

export const getContact = (req: Request, res: Response) => {
  res.json(contact);
};