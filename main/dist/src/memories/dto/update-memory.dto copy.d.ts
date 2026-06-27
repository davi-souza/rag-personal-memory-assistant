export declare class UpdateMemoryDto {
    llmStatus: 'pending' | 'processing' | 'done' | 'error';
    embedding?: number[] | null;
    metadata?: object | null;
}
