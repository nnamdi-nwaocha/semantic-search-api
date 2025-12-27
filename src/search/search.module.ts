import { Module } from '@nestjs/common';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { QdrantModule } from 'src/qdrant/qdrant.module';
import { EmbeddingsModule } from 'src/embeddings/embeddings.module';

@Module({
  providers: [SearchService],
  controllers: [SearchController],
  imports: [QdrantModule, EmbeddingsModule],
})
export class SearchModule {}
