import { createContext } from 'react';

export const AppContext = createContext({
  loadings: {
    fetchMemories: true,
    talk: false,
  },
  memories: [],
  talkResponse: null,
});