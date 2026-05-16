"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Véhicule API')
        .setDescription('API illustrant l\'architecture NestJS avec injection de dépendances — analogie du véhicule')
        .setVersion('1.0')
        .addTag('moteur')
        .addTag('generateur')
        .addTag('phare')
        .addTag('audio')
        .addTag('vehicule')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map