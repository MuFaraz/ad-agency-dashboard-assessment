import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Campaign } from './entities/campaign.entity';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(Campaign)
    private campaignsRepository: Repository<Campaign>,
  ) {}

  async findAll(query: any) {
    const { status, client, sort_by = 'created_at', order = 'DESC', limit = 10, offset = 0 } = query;
    const qb = this.campaignsRepository.createQueryBuilder('campaign');
    
    qb.where('campaign.deleted_at IS NULL');
    
    if (status) qb.andWhere('campaign.status = :status', { status });
    if (client) qb.andWhere('campaign.client ILIKE :client', { client: `%${client}%` });
    
    qb.orderBy(`campaign.${sort_by}`, order.toUpperCase() as 'ASC' | 'DESC');
    qb.take(limit).skip(offset);
    
    const [items, total] = await qb.getManyAndCount();
    return { items, total, limit, offset };
  }

  findOne(id: string) {
    return this.campaignsRepository.findOne({ where: { id } });
  }

  create(campaignData: Partial<Campaign>) {
    const campaign = this.campaignsRepository.create(campaignData);
    return this.campaignsRepository.save(campaign);
  }

  async update(id: string, updateData: Partial<Campaign>) {
    await this.campaignsRepository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.campaignsRepository.softDelete(id);
    return { message: 'Campaign soft-deleted successfully' };
  }
}
