import { DocumentBuilder, SwaggerCustomOptions } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('NestJS Users & Products API')
  .setDescription('Authentification JWT + CRUD produits')
  .setVersion('1.0')
  .addBearerAuth() // bouton "Authorize" dans Swagger
  .build();

export const swaggerCustomOptions: SwaggerCustomOptions = {
  customSiteTitle: 'API Docs',
};
export default swaggerConfig;
