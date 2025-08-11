import { Module } from '@nestjs/common';
import { AdvertisementRepository } from '../advertisement.repository';
import { AdvertisementRelationalRepository } from './repositories/advertisement.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdvertisementEntity } from './entities/advertisement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AdvertisementEntity])],
  providers: [
    {
      provide: AdvertisementRepository,
      useClass: AdvertisementRelationalRepository,
    },
  ],
  exports: [AdvertisementRepository],
})
export class RelationalAdvertisementPersistenceModule {}
