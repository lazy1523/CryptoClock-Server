import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Advertisement } from '../../domain/advertisement';

export abstract class AdvertisementRepository {
  abstract create(
    data: Omit<Advertisement, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Advertisement>;

  abstract findAllWithPagination({
    paginationOptions,
    isActive,
  }: {
    paginationOptions: IPaginationOptions;
    isActive?: boolean;
  }): Promise<Advertisement[]>;

  abstract findById(
    id: Advertisement['id'],
  ): Promise<NullableType<Advertisement>>;

  abstract findByIds(ids: Advertisement['id'][]): Promise<Advertisement[]>;

  abstract findActiveAds(): Promise<Advertisement[]>;

  abstract update(
    id: Advertisement['id'],
    payload: DeepPartial<Advertisement>,
  ): Promise<Advertisement | null>;

  abstract remove(id: Advertisement['id']): Promise<void>;
}
