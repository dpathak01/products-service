import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Auth Service API',
      version: '1.0.0',
      description: 'Authentication & Authorization microservice'
    },
    servers: [
      {
        url: 'http://localhost:4000',
        description: 'Local'
      }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },

  // 👇 VERY IMPORTANT
  apis: ['src/**/*.routes.ts']
});
