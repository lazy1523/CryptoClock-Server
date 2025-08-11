import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { AdvertisementEntity } from '../entities/advertisement.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Advertisement } from '../../../../domain/advertisement';
import { AdvertisementRepository } from '../../advertisement.repository';
import { AdvertisementMapper } from '../mappers/advertisement.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class AdvertisementRelationalRepository
  implements AdvertisementRepository
{
  constructor(
    @InjectRepository(AdvertisementEntity)
    private readonly advertisementRepository: Repository<AdvertisementEntity>,
  ) {}

  async create(
    data: Omit<Advertisement, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Advertisement> {
    const persistenceModel = AdvertisementMapper.toPersistence({
      ...data,
    } as Advertisement);
    const newEntity = await this.advertisementRepository.save(
      this.advertisementRepository.create(persistenceModel),
    );
    return AdvertisementMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
    isActive,
  }: {
    paginationOptions: IPaginationOptions;
    isActive?: boolean;
  }): Promise<Advertisement[]> {
    const queryBuilder =
      this.advertisementRepository.createQueryBuilder('advertisement');

    if (isActive !== undefined) {
      queryBuilder.where('advertisement.isActive = :isActive', { isActive });
    }

    queryBuilder
      .orderBy('advertisement.sortOrder', 'ASC')
      .addOrderBy('advertisement.createdAt', 'DESC')
      .skip((paginationOptions.page - 1) * paginationOptions.limit)
      .take(paginationOptions.limit);

    const entities = await queryBuilder.getMany();

    return entities.map((entity) => AdvertisementMapper.toDomain(entity));
  }

  async findById(
    id: Advertisement['id'],
  ): Promise<NullableType<Advertisement>> {
    const entity = await this.advertisementRepository.findOne({
      where: { id },
    });

    return entity ? AdvertisementMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Advertisement['id'][]): Promise<Advertisement[]> {
    const entities = await this.advertisementRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => AdvertisementMapper.toDomain(entity));
  }

  async findActiveAds(): Promise<Advertisement[]> {
    const now = new Date();
    const entities = await this.advertisementRepository
      .createQueryBuilder('advertisement')
      .where('advertisement.isActive = :isActive', { isActive: true })
      .andWhere(
        '(advertisement.startTime IS NULL OR advertisement.startTime <= :now)',
        { now },
      )
      .andWhere(
        '(advertisement.endTime IS NULL OR advertisement.endTime > :now)',
        { now },
      )
      .orderBy('advertisement.sortOrder', 'ASC')
      .getMany();

    return entities.map((entity) => AdvertisementMapper.toDomain(entity));
  }

  async update(
    id: Advertisement['id'],
    payload: Partial<Advertisement>,
  ): Promise<Advertisement> {
    const entity = await this.advertisementRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Advertisement not found');
    }

    const updatedEntity = await this.advertisementRepository.save(
      this.advertisementRepository.create(
        AdvertisementMapper.toPersistence({
          ...AdvertisementMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return AdvertisementMapper.toDomain(updatedEntity);
  }

  async remove(id: Advertisement['id']): Promise<void> {
    await this.advertisementRepository.delete(id);
  }
}
