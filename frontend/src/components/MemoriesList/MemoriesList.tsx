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
    <div className="memory-card">
      <div className="memory-body">
        <div className="memory-text">
          {rawText}
        </div>
        <button
          className="memory-delete"
          disabled={deleteLoading}
          onClick={() => onDeleteMemory()}
        >
          {
            deleteLoading
              ? <div className="loader"></div>
              : <>&times;</>
          }
        </button>
      </div>
      <div className="memory-date">
        {new Date(createdAt).toLocaleString()}
      </div>
    </div>
  );
};

export const MemoriesList = () => {
  const { memories, setLoading, setMemories } = useContext(AppContext);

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
    <div className="flex-container">
      <div className="width-container memories-container">
        {memories.map((memory) => <MemoryCard key={memory.id} {...memory} />)}
      </div>
    </div>
  );
};
