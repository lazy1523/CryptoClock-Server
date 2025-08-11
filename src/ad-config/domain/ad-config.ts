import { ApiProperty } from '@nestjs/swagger';

export class AdConfig {
  @ApiProperty({
    type: String,
  })
  id: string;

  @ApiProperty({
    type: String,
  })
  key: string;

  @ApiProperty({
    type: String,
    required: false,
  })
  value?: string;

  @ApiProperty({
    type: String,
    maxLength: 200,
    required: false,
  })
  description?: string;

  @ApiProperty({
    type: Boolean,
    default: true,
  })
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
