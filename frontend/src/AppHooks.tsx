import { useState, useCallback } from 'react';

export const useAppHooks = () => {
  const [appState, setAppState] = useState({
    loading: {
      memories: true,
      talk: false,
    },
    memories: [],
  });

  const setLoading = useCallback((loading: string) => {
    if (loading !== 'memories' && loading !== 'talk') {
      return;
    }

    setAppState((prev: any) => ({
      ...prev,
      loading: {
        ...prev.loading,
        [loading]: !prev.loading[loading],
      },
    }));
  }, [setAppState]);

  const setMemories = useCallback((memories: string[]) => {
    setAppState((prev: any) => ({
      ...prev,
      memories,
    }));
  }, [setAppState]);

  const addMemory = useCallback((memory: any) => {
    setAppState((prev: any) => ({
      ...prev,
      memories: [memory, ...prev.memories],
    }));
  }, [setAppState]);

  const removeMemory = useCallback((memoryId: string) => {
    setAppState((prev: any) => ({
      ...prev,
      memories: prev.memories.filter((memory: any) => memory.id !== memoryId),
    }));
  }, [setAppState]);

  return {
    ...appState,
    setLoading,
    setMemories,
    addMemory,
    removeMemory,
  };
}