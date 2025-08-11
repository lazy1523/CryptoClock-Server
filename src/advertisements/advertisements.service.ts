import { Injectable } from '@nestjs/common';
import { CreateAdvertisementDto } from './dto/create-advertisement.dto';
import { UpdateAdvertisementDto } from './dto/update-advertisement.dto';
import { PublicAdvertisementResponseDto } from './dto/public-advertisement-response.dto';
import { AdvertisementRepository } from './infrastructure/persistence/advertisement.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Advertisement } from './domain/advertisement';

@Injectable()
export class AdvertisementsService {
  constructor(
    private readonly advertisementRepository: AdvertisementRepository,
  ) {}

  async create(createAdvertisementDto: CreateAdvertisementDto) {
    return this.advertisementRepository.create({
      content: createAdvertisementDto.content,
      link: createAdvertisementDto.link,
      highlightText: createAdvertisementDto.highlightText,
      highlightUrl: createAdvertisementDto.highlightUrl,
      isActive: createAdvertisementDto.isActive ?? true,
      sortOrder: createAdvertisementDto.sortOrder ?? 0,
      startTime: createAdvertisementDto.startTime
        ? new Date(createAdvertisementDto.startTime)
        : undefined,
      endTime: createAdvertisementDto.endTime
        ? new Date(createAdvertisementDto.endTime)
        : undefined,
    });
  }

  findAllWithPagination({
    paginationOptions,
    isActive,
  }: {
    paginationOptions: IPaginationOptions;
    isActive?: boolean;
  }) {
    return this.advertisementRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      isActive,
    });
  }

  findActiveAds() {
    return this.advertisementRepository.findActiveAds();
  }

  findById(id: Advertisement['id']) {
    return this.advertisementRepository.findById(id);
  }

  findByIds(ids: Advertisement['id'][]) {
    return this.advertisementRepository.findByIds(ids);
  }

  async update(
    id: Advertisement['id'],
    updateAdvertisementDto: UpdateAdvertisementDto,
  ) {
    const updateData: Partial<Advertisement> = {
      content: updateAdvertisementDto.content,
      link: updateAdvertisementDto.link,
      highlightText: updateAdvertisementDto.highlightText,
      highlightUrl: updateAdvertisementDto.highlightUrl,
      isActive: updateAdvertisementDto.isActive,
      sortOrder: updateAdvertisementDto.sortOrder,
    };

    if (updateAdvertisementDto.startTime) {
      updateData.startTime = new Date(updateAdvertisementDto.startTime);
    }

    if (updateAdvertisementDto.endTime) {
      updateData.endTime = new Date(updateAdvertisementDto.endTime);
    }

    return this.advertisementRepository.update(id, updateData);
  }

  remove(id: Advertisement['id']) {
    return this.advertisementRepository.remove(id);
  }

  async getLatestPublicAd(): Promise<PublicAdvertisementResponseDto> {
    const activeAds = await this.advertisementRepository.findActiveAds();

    if (!activeAds || activeAds.length === 0) {
      return {
        show: false,
        content: '',
        highlightText: '',
        url: '',
        highlightUrl: '',
      };
    }

    // 获取第一个激活的广告（已按sortOrder排序）
    const latestAd = activeAds[0];

    return {
      show: true,
      content: latestAd.content,
      highlightText: latestAd.highlightText || '',
      url: latestAd.link || '',
      highlightUrl: latestAd.highlightUrl || '',
    };
  }
}
