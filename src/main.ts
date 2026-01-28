import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('User API')
    .setDescription('API documentation for NestJS + Prisma project')
    .setVersion('1.0')
    .addTag('users')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  (BigInt.prototype as any).toJSON = function () {
    return Number(this);
  };

  app.enableCors({
    origin: 'http://localhost:3001', // Next.js port
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
