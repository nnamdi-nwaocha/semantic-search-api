import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QdrantModule } from './qdrant/qdrant.module';
import { EmbeddingsModule } from './embeddings/embeddings.module';
import { DocumentsModule } from './documents/documents.module';
import { SearchModule } from './search/search.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: '.env',
  }),
  // ... we will add other modules here later
  QdrantModule,
  EmbeddingsModule,
  DocumentsModule, 
  SearchModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
