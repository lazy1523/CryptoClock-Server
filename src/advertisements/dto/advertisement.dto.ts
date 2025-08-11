import { ApiProperty } from '@nestjs/swagger';
import { Advertisement } from '../domain/advertisement';

export class AdvertisementDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  content: string;

  @ApiProperty({ required: false })
  link?: string;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  sortOrder: number;

  @ApiProperty({ required: false })
  startTime?: Date;

  @ApiProperty({ required: false })
  endTime?: Date;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(advertisement: Advertisement) {
    this.id = advertisement.id;
    this.content = advertisement.content;
    this.link = advertisement.link;
    this.isActive = advertisement.isActive;
    this.sortOrder = advertisement.sortOrder;
    this.startTime = advertisement.startTime;
    this.endTime = advertisement.endTime;
    this.createdAt = advertisement.createdAt;
    this.updatedAt = advertisement.updatedAt;
  }
}
