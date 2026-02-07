declare module 'swagger-jsdoc' {
  import type { OpenAPIV3 } from 'openapi-types';

  type SwaggerDefinition =
    Omit<OpenAPIV3.Document, 'paths'> & {
      paths?: OpenAPIV3.PathsObject;
    };

  interface Options {
    definition: SwaggerDefinition;
    apis: string[];
  }

  function swaggerJSDoc(options: Options): OpenAPIV3.Document;

  export default swaggerJSDoc;
}
