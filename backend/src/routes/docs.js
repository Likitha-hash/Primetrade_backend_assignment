const router = require('express').Router();
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Backend Intern API', version: '1.0.0' },
    servers: [{ url: 'http://localhost:4000' }]
  },
  apis: ['./src/routes/*.js','./src/controllers/*.js'] // basic - you can add JSDoc comments later
};

const specs = swaggerJsdoc(options);
router.use('/', swaggerUi.serve, swaggerUi.setup(specs));
module.exports = router;
