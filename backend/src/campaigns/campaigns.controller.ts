import { 
    Controller, 
    Get, 
    Post, 
    Body, 
    Param, 
    Delete, 
    Put, 
    Query, 
    UseGuards,
    HttpStatus,
    HttpCode,
    BadRequestException
} from '@nestjs/common';
import { CampaignsService } from './campaigns.service';
import { Campaign } from './entities/campaign.entity';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { AuthGuard } from '@nestjs/passport'; // Simple passport guard for this test
import { Request } from 'express';

@Controller('campaigns')
@UseGuards(AuthGuard('jwt'))
export class CampaignsController {
  constructor(private readonly campaignsService: CampaignsService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.campaignsService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const campaign = await this.campaignsService.findOne(id);
    if (!campaign) throw new BadRequestException('Campaign not found');
    return campaign;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() campaign: CreateCampaignDto) {
    return this.campaignsService.create(campaign);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() campaign: Partial<Campaign>) {
    return this.campaignsService.update(id, campaign);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.campaignsService.remove(id);
  }
}
