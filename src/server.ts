import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import portfolioRoutes from './routes/portfolioRoutes.js';

const app = express();
const port = process.env.PORT || 3000;

// Swagger configuration
const swaggerDocs = {
  openapi: '3.0.0',
  info: {
    title: 'Portfolio API',
    version: '1.0.0',
    description: 'API for personal portfolio information',
  },
  servers: [
    {
      url: `http://localhost:${port}`,
      description: 'Local server',
    },
  ],
  tags: [
    {
      name: 'Portfolio',
      description: 'Portfolio API endpoints',
    },
  ],
  paths: {
    '/api/about': {
      get: {
        tags: ['Portfolio'],
        summary: 'Get personal information',
        description: 'Retrieve personal information for the portfolio',
        responses: {
          '200': {
            description: 'Personal information retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PersonalInfo',
                },
              },
            },
          },
        },
      },
    },
    '/api/skills': {
      get: {
        tags: ['Portfolio'],
        summary: 'Get skills information',
        description: 'Retrieve all skills grouped by category',
        responses: {
          '200': {
            description: 'Skills information retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Skill',
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/experience': {
      get: {
        tags: ['Portfolio'],
        summary: 'Get experience information',
        description: 'Retrieve all work experience entries',
        responses: {
          '200': {
            description: 'Experience information retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Experience',
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/education': {
      get: {
        tags: ['Portfolio'],
        summary: 'Get education information',
        description: 'Retrieve all education entries',
        responses: {
          '200': {
            description: 'Education information retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Education',
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/projects': {
      get: {
        tags: ['Portfolio'],
        summary: 'Get projects information',
        description: 'Retrieve all projects',
        responses: {
          '200': {
            description: 'Projects information retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Project',
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/contact': {
      get: {
        tags: ['Portfolio'],
        summary: 'Get contact information',
        description: 'Retrieve contact information',
        responses: {
          '200': {
            description: 'Contact information retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Contact',
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      PersonalInfo: {
        type: 'object',
        properties: {
          name: { type: 'string', example: 'John Doe' },
          title: { type: 'string', example: 'Full Stack Developer' },
          about: { type: 'string', example: 'Passionate developer with 5+ years of experience...' },
          bio: { type: 'string', example: 'I love building innovative solutions...' },
          profileImage: { type: 'string', example: 'https://example.com/profile.jpg' },
        },
      },
      Skill: {
        type: 'object',
        properties: {
          category: { type: 'string', example: 'Frontend' },
          skills: {
            type: 'array',
            items: { type: 'string' },
            example: ['React', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
          },
        },
      },
      Experience: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '1' },
          company: { type: 'string', example: 'Tech Corp' },
          position: { type: 'string', example: 'Senior Full Stack Developer' },
          location: { type: 'string', example: 'New York, USA' },
          startDate: { type: 'string', example: '2020-01' },
          endDate: { type: 'string', example: '2023-12' },
          current: { type: 'boolean', example: false },
          description: { type: 'string', example: 'Led development of microservices architecture...' },
          responsibilities: {
            type: 'array',
            items: { type: 'string' },
            example: ['Led team of 5 developers', 'Improved performance by 40%'],
          },
        },
      },
      Education: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '1' },
          institution: { type: 'string', example: 'University of Technology' },
          degree: { type: 'string', example: 'Bachelor of Science' },
          field: { type: 'string', example: 'Computer Science' },
          location: { type: 'string', example: 'California, USA' },
          startDate: { type: 'string', example: '2015-09' },
          endDate: { type: 'string', example: '2019-06' },
          gpa: { type: 'string', example: '3.8/4.0' },
          achievements: {
            type: 'array',
            items: { type: 'string' },
            example: ['Dean\'s List', 'Outstanding Student Award'],
          },
        },
      },
      Project: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '1' },
          name: { type: 'string', example: 'E-commerce Platform' },
          description: { type: 'string', example: 'Full-stack e-commerce solution with payment integration' },
          technologies: {
            type: 'array',
            items: { type: 'string' },
            example: ['React', 'Node.js', 'MongoDB', 'Stripe'],
          },
          image: { type: 'string', example: 'https://example.com/project.jpg' },
          githubUrl: { type: 'string', example: 'https://github.com/johndoe/project' },
          liveUrl: { type: 'string', example: 'https://project-demo.com' },
          featured: { type: 'boolean', example: true },
        },
      },
      Contact: {
        type: 'object',
        properties: {
          email: { type: 'string', example: 'john@example.com' },
          phone: { type: 'string', example: '+1234567890' },
          location: { type: 'string', example: 'New York, USA' },
          linkedin: { type: 'string', example: 'https://linkedin.com/in/johndoe' },
          github: { type: 'string', example: 'https://github.com/johndoe' },
          twitter: { type: 'string', example: 'https://twitter.com/johndoe' },
          website: { type: 'string', example: 'https://johndoe.com' },
        },
      },
    },
  },
};

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', portfolioRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`API Documentation available at http://localhost:${port}/api-docs`);
});