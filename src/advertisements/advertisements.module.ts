import { Module } from '@nestjs/common';
import { AdvertisementsService } from './advertisements.service';
import { AdvertisementsController } from './advertisements.controller';
import { PublicAdvertisementsController } from './public-advertisements.controller';
import { RelationalAdvertisementPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [RelationalAdvertisementPersistenceModule],
  controllers: [AdvertisementsController, PublicAdvertisementsController],
  providers: [AdvertisementsService],
  exports: [AdvertisementsService, RelationalAdvertisementPersistenceModule],
})
export class AdvertisementsModule {}
