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
        <div className="app-content width-container">
          <section className="intro" aria-labelledby="page-title">
            <span className="intro-eyebrow">Your second brain</span>
            <h2 id="page-title">Memories, ready when you are.</h2>
            <p>Capture the things that matter and find them again through a simple conversation.</p>
          </section>
          <MemoriesList />
        </div>
        <Chat />
      </main>
    </AppContext>
  );
};
