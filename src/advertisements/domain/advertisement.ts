import { ApiProperty } from '@nestjs/swagger';

export class Advertisement {
  @ApiProperty({
    type: String,
  })
  id: string;

  @ApiProperty({
    type: String,
    maxLength: 500,
  })
  content: string;

  @ApiProperty({
    type: String,
    maxLength: 200,
    required: false,
  })
  link?: string;

  @ApiProperty({
    type: String,
    maxLength: 100,
    required: false,
  })
  highlightText?: string;

  @ApiProperty({
    type: String,
    maxLength: 200,
    required: false,
  })
  highlightUrl?: string;

  @ApiProperty({
    type: Boolean,
    default: true,
  })
  isActive: boolean;

  @ApiProperty({
    type: Number,
    default: 0,
  })
  sortOrder: number;

  @ApiProperty({
    type: Date,
    required: false,
  })
  startTime?: Date;

  @ApiProperty({
    type: Date,
    required: false,
  })
  endTime?: Date;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
