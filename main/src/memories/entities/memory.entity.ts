import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('memories')
export class Memory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'raw_text' })
  rawText!: string;

  @Column({ type: 'vector', length: 768, nullable: true })
  embedding!: number[] | null;

  @Column({ type: 'jsonb', nullable: true })
  metadata!: Record<string, unknown> | null;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt!: Date;

  @Column({ name: 'llm_status', default: 'pending' })
  llmStatus!: 'pending' | 'processing' | 'done' | 'error';
}
