import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Véhicule API')
    .setDescription('API illustrant l\'architecture NestJS avec injection de dépendances — analogie du véhicule')
    .setVersion('1.0')
    .addTag('moteur')
    .addTag('generateur')
    .addTag('phare')
    .addTag('audio')
    .addTag('vehicule')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

