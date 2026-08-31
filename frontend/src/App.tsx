import './App.css';
import { Header } from './components/Header/Header';
import { Chat } from './components/Chat/Chat';
import { AppContext } from './AppContext';
import { useAppHooks } from './AppHooks';
import { MemoriesList } from './components/MemoriesList/MemoriesList';

export const App = () => {
  const appHooks = useAppHooks();
  return <AppContext value={appHooks}>
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <section className="hero" aria-labelledby="hero-title">
          <div><span className="eyebrow">Your private knowledge space</span><h2 id="hero-title">Remember everything.<br/><span>Recall it naturally.</span></h2></div>
          <p>Save thoughts, facts, and moments as they happen. Ask in plain language whenever you need them back.</p>
        </section>
        <MemoriesList />
      </main>
      <Chat />
    </div>
  </AppContext>;
};
