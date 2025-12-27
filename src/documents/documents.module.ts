import { Module } from '@nestjs/common';
import { DocumentProcessorService } from './document-processor/document-processor.service';
import { DocumentIngestionService } from './document-ingestion/document-ingestion.service';
import { DocumentsController } from './documents.controller';
import { EmbeddingsModule } from 'src/embeddings/embeddings.module';
import { QdrantModule } from 'src/qdrant/qdrant.module';

@Module({
  providers: [DocumentProcessorService, DocumentIngestionService],
  controllers: [DocumentsController],
  imports: [QdrantModule, EmbeddingsModule],
})
export class DocumentsModule {}
