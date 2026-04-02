import { IsString, IsNotEmpty, IsNumber, Min, IsOptional, Max, IsEnum } from 'class-validator';

export class CreateCampaignDto {
  @IsString()
  @IsNotEmpty({ message: 'Campaign name is required' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Client name is required' })
  client: string;

  @IsNumber()
  @Min(1, { message: 'Budget must be greater than 0' })
  budget: number;

  @IsString()
  @IsEnum(['active', 'paused', 'ended'], { message: 'Status must be active, paused, or ended' })
  @IsOptional()
  status?: string;

  // Additional fields from the frontend that shouldn't crash it if we allow them
  @IsOptional()
  @IsNumber()
  spend?: number;

  @IsOptional()
  @IsNumber()
  impressions?: number;

  @IsOptional()
  @IsNumber()
  clicks?: number;

  @IsOptional()
  @IsNumber()
  conversions?: number;

  @IsOptional()
  @IsNumber()
  roas?: number;

  @IsOptional()
  @IsNumber()
  ctr?: number;
}
