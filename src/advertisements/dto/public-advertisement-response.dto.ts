import { ApiProperty } from '@nestjs/swagger';

export class PublicAdvertisementResponseDto {
  @ApiProperty({
    description: '是否显示广告',
    example: true,
  })
  show: boolean;

  @ApiProperty({
    description: '广告内容，支持{{highlight}}占位符',
    example: '发现更多加密货币工具 • {{highlight}} • 智能投资建议',
  })
  content: string;

  @ApiProperty({
    description: '高亮文本，用于替换content中的{{highlight}}',
    example: '立即下载',
  })
  highlightText: string;

  @ApiProperty({
    description: '主要链接URL',
    example: 'https://example.com/crypto-tools',
  })
  url: string;

  @ApiProperty({
    description: '高亮文本的链接URL',
    example: 'https://example.com/download',
  })
  highlightUrl: string;
}
