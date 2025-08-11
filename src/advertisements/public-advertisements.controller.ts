import { Controller, Get } from '@nestjs/common';
import { AdvertisementsService } from './advertisements.service';
import { PublicAdvertisementResponseDto } from './dto/public-advertisement-response.dto';
import { ApiOkResponse, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Public Advertisements')
@Controller({
  path: 'public/advertisements',
  version: '1',
})
export class PublicAdvertisementsController {
  constructor(private readonly advertisementsService: AdvertisementsService) {}

  @Get('latest')
  @ApiOperation({
    summary: '获取最新广告内容',
    description: '获取当前激活的最新广告内容，无需授权即可访问',
  })
  @ApiOkResponse({
    type: PublicAdvertisementResponseDto,
    description: '返回最新的广告内容',
  })
  getLatestAd(): Promise<PublicAdvertisementResponseDto> {
    return this.advertisementsService.getLatestPublicAd();
  }
}
