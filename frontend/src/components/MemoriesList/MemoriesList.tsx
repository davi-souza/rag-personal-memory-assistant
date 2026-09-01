import { useCallback, useContext, useEffect, useState } from 'react';
import { AppContext, type MemorySummary } from '../../AppContext';
import { deleteMemory, fetchMemories } from '../api';
import './MemoriesList.css';

const formatDate = (date: string) => new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit',
}).format(new Date(date));

const MemoryCard = ({ id, rawText, createdAt }: MemorySummary) => {
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { removeMemory } = useContext(AppContext);

  const onDeleteMemory = useCallback(async () => {
    if (!window.confirm('Delete this memory? This cannot be undone.')) return;
    try {
      setDeleteLoading(true);
      if (await deleteMemory(id)) removeMemory(id);
    } catch (error) {
      console.error('Error deleting memory', error);
    } finally {
      setDeleteLoading(false);
    }
  }, [id, removeMemory]);

  return (
    <article className="memory-card">
      <div className="memory-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 6h8M8 10h8M8 14h5M6 3h12a2 2 0 0 1 2 2v14l-4-3-4 3-4-3-4 3V5a2 2 0 0 1 2-2Z" /></svg>
      </div>
      <div className="memory-content">
        <p>{rawText}</p>
        <time dateTime={createdAt}>{formatDate(createdAt)}</time>
      </div>
      <button className="memory-delete" disabled={deleteLoading} onClick={onDeleteMemory} aria-label="Delete memory" title="Delete memory">
        {deleteLoading ? <span className="loader" /> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 9 6 6m0-6-6 6M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" /></svg>}
      </button>
    </article>
  );
};

export const MemoriesList = () => {
  const { loading, memories, setLoading, setMemories } = useContext(AppContext);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadMemories = async () => {
      try {
        setLoading('memories', true); setError(false);
        setMemories(await fetchMemories());
      } catch (loadError) {
        console.error('Error loading memories', loadError); setError(true);
      } finally { setLoading('memories', false); }
    };
    void loadMemories();
  }, [setLoading, setMemories]);

  if (loading.memories) return <div className="empty-state"><span className="loader" /><p>Bringing back your memories…</p></div>;
  if (error) return <div className="empty-state error-state"><h2>We couldn't reach your memories</h2><p>Check that the API is running, then refresh this page.</p></div>;
  if (!memories.length) return <div className="empty-state"><div className="empty-orb">✦</div><h2>A quiet mind, ready for more.</h2><p>Add your first memory below. It can be a name, a plan, or anything you don't want to lose.</p></div>;

  return <section aria-label="Saved memories"><div className="section-heading"><h2>Recent memories</h2><span>Newest first</span></div><div className="memories-grid">{memories.map((memory) => <MemoryCard key={memory.id} {...memory} />)}</div></section>;
};
