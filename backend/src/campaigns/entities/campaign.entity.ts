import { 
    Entity, 
    Column, 
    PrimaryGeneratedColumn, 
    CreateDateColumn, 
    UpdateDateColumn, 
    DeleteDateColumn 
} from 'typeorm';

@Entity('campaigns')
export class Campaign {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    client: string; // Simplified for this test

    @Column({ default: 'active' })
    status: string;

    @Column({ type: 'decimal', precision: 15, scale: 2 })
    budget: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    spend: number;

    @Column({ type: 'bigint', default: 0 })
    impressions: number;

    @Column({ type: 'bigint', default: 0 })
    clicks: number;

    @Column({ type: 'bigint', default: 0 })
    conversions: number;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @DeleteDateColumn()
    deleted_at: Date;
}
