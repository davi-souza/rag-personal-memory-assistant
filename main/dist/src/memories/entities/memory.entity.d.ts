export declare class Memory {
    id: string;
    rawText: string;
    embedding: number[] | null;
    metadata: Record<string, unknown> | null;
    createdAt: Date;
    updatedAt: Date;
    llmStatus: 'pending' | 'processing' | 'done' | 'error';
}
