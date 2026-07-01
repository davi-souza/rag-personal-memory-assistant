import { useCallback, useState } from 'react';
import { AppContextValue, AppState, LoadingKey, MemorySummary } from './AppContext';

const initialAppState: AppState = {
  loading: {
    memories: true,
    talk: false,
  },
  memories: [],
};

export const useAppHooks = (): AppContextValue => {
  const [appState, setAppState] = useState<AppState>(initialAppState);

  const setLoading = useCallback((loading: LoadingKey, isLoading: boolean) => {
    setAppState((previousState) => ({
      ...previousState,
      loading: {
        ...previousState.loading,
        [loading]: isLoading,
      },
    }));
  }, []);

  const setMemories = useCallback((memories: MemorySummary[]) => {
    setAppState((previousState) => ({
      ...previousState,
      memories,
    }));
  }, []);

  const addMemory = useCallback((memory: MemorySummary) => {
    setAppState((previousState) => ({
      ...previousState,
      memories: [memory, ...previousState.memories],
    }));
  }, []);

  const removeMemory = useCallback((memoryId: string) => {
    setAppState((previousState) => ({
      ...previousState,
      memories: previousState.memories.filter((memory) => memory.id !== memoryId),
    }));
  }, []);

  return {
    ...appState,
    setLoading,
    setMemories,
    addMemory,
    removeMemory,
  };
};
