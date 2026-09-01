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
      <div className="app-shell">
        <Header />
        <main className="app-main width-container">
          <section className="hero" aria-labelledby="page-title">
            <div>
              <p className="eyebrow">Your private knowledge space</p>
              <h1 id="page-title">Remember everything that matters.</h1>
              <p className="hero-copy">Capture thoughts, details, and moments. Ask naturally whenever you need to bring one back.</p>
            </div>
            <div className="memory-count" aria-label={`${appHooks.memories.length} saved memories`}>
              <strong>{appHooks.memories.length}</strong><span>saved memories</span>
            </div>
          </section>
          <MemoriesList />
        </main>
        <Chat />
      </div>
    </AppContext>
  );
};
