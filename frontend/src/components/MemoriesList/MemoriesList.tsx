import { useContext, useEffect, useState, useCallback } from 'react';
import { AppContext, MemorySummary } from '../../AppContext';
import { fetchMemories, deleteMemory } from '../api';
import './MemoriesList.css';

const MemoryCard = ({ id, rawText, createdAt }: MemorySummary) => {
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { removeMemory } = useContext(AppContext);

  const onDeleteMemory = useCallback(async () => {
    try {
      if (!window.confirm('Delete memory?')) {
        return;
      }

      setDeleteLoading(true);
      const deleted = await deleteMemory(id);
      if (deleted) {
        removeMemory(id);
      }
    } catch (error) {
      console.error('>> error deleting memory', error);
    } finally {
      setDeleteLoading(false);
    }
  }, [id, removeMemory]);

  return (
    <article className="memory-card">
      <div className="memory-body">
        <p className="memory-text">
          {rawText}
        </p>
        <button
          type="button"
          className="memory-delete"
          disabled={deleteLoading}
          onClick={() => onDeleteMemory()}
          aria-label="Delete memory"
        >
          {
            deleteLoading
              ? <div className="loader"></div>
              : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" />
                </svg>
              )
          }
        </button>
      </div>
      <time className="memory-date" dateTime={createdAt}>
        {new Date(createdAt).toLocaleString()}
      </time>
    </article>
  );
};

export const MemoriesList = () => {
  const { loading, memories, setLoading, setMemories } = useContext(AppContext);

  useEffect(() => {
    const loadMemories = async () => {
      try {
        setLoading('memories', true);
        const fetchedMemories = await fetchMemories();
        setMemories(fetchedMemories);
      } catch (error) {
        console.error('>> error loading memories', error);
      } finally {
        setLoading('memories', false);
      }
    };

    void loadMemories();
  }, [setLoading, setMemories]);

  return (
    <section aria-labelledby="memories-title">
      <div className="memories-heading">
        <div>
          <span className="section-label">Library</span>
          <h3 id="memories-title">Recent memories</h3>
        </div>
        {!loading.memories && <span className="memory-count">{memories.length} saved</span>}
      </div>
      <div className="memories-container" aria-live="polite">
        {loading.memories && (
          <div className="memory-state">
            <div className="loader" />
            Loading your memories…
          </div>
        )}
        {!loading.memories && memories.length === 0 && (
          <div className="memory-state memory-empty">
            <span aria-hidden="true">✦</span>
            <strong>Your library is ready.</strong>
            <p>Add your first memory using the composer below.</p>
          </div>
        )}
        {memories.map((memory) => <MemoryCard key={memory.id} {...memory} />)}
      </div>
    </section>
  );
};
