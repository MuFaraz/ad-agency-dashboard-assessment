import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  message: string;

  @Column({ default: 'info' })
  type: string;

  @Column({ nullable: true })
  campaign_id: string;

  @CreateDateColumn()
  created_at: Date;
}
