import { Advertisement } from '../../../../domain/advertisement';
import { AdvertisementEntity } from '../entities/advertisement.entity';

export class AdvertisementMapper {
  static toDomain(raw: AdvertisementEntity): Advertisement {
    const domainEntity = new Advertisement();
    domainEntity.id = raw.id;
    domainEntity.content = raw.content;
    domainEntity.link = raw.link;
    domainEntity.highlightText = raw.highlightText;
    domainEntity.highlightUrl = raw.highlightUrl;
    domainEntity.isActive = raw.isActive;
    domainEntity.sortOrder = raw.sortOrder;
    domainEntity.startTime = raw.startTime;
    domainEntity.endTime = raw.endTime;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Advertisement): AdvertisementEntity {
    const persistenceEntity = new AdvertisementEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.content = domainEntity.content;
    persistenceEntity.link = domainEntity.link;
    persistenceEntity.highlightText = domainEntity.highlightText;
    persistenceEntity.highlightUrl = domainEntity.highlightUrl;
    persistenceEntity.isActive = domainEntity.isActive;
    persistenceEntity.sortOrder = domainEntity.sortOrder;
    persistenceEntity.startTime = domainEntity.startTime;
    persistenceEntity.endTime = domainEntity.endTime;
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}
