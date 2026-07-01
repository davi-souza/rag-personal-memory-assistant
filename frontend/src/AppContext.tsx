import { createContext } from 'react';

export type LoadingKey = 'memories' | 'talk';

export type MemorySummary = {
  id: string;
  rawText: string;
  createdAt: string;
};

export type AppState = {
  loading: Record<LoadingKey, boolean>;
  memories: MemorySummary[];
};

export type AppContextValue = AppState & {
  setLoading: (loading: LoadingKey, isLoading: boolean) => void;
  setMemories: (memories: MemorySummary[]) => void;
  addMemory: (memory: MemorySummary) => void;
  removeMemory: (memoryId: string) => void;
};

const noop = () => undefined;

export const AppContext = createContext<AppContextValue>({
  loading: {
    memories: true,
    talk: false,
  },
  memories: [],
  setLoading: noop,
  setMemories: noop,
  addMemory: noop,
  removeMemory: noop,
});
