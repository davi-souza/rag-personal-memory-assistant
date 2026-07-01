import './App.css';
import { Header } from './components/Header/Header';
import { Chat } from './components/Chat/Chat';
import { AppContext } from './AppContext';
import { useAppHooks } from './AppHooks';
import { MemoriesList } from './components/MemoriesList/MemoriesList';

export const App = () => {
  const appHooks = useAppHooks();

  return (
    <AppContext value={appHooks}>
      <Header />
      <main className="app-main">
        <MemoriesList />
        <Chat />
      </main>
    </AppContext>
  );
};
