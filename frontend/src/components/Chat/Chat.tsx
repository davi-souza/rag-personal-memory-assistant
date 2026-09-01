import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../../AppContext';
import { talk } from '../api';
import './Chat.css';

export const Chat = () => {
  const [message, setMessage] = useState('');
  const [talkResponse, setTalkResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const typingTimerRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);
  const { loading, setLoading, addMemory } = useContext(AppContext);

  const clearTypingTimer = useCallback(() => {
    if (typingTimerRef.current !== null) window.clearTimeout(typingTimerRef.current);
    typingTimerRef.current = null;
  }, []);

  useEffect(() => clearTypingTimer, [clearTypingTimer]);

  const typeResponseText = useCallback((text: string) => {
    clearTypingTimer(); setTalkResponse('');
    let nextIndex = 0;
    const typeNextCharacter = () => {
      nextIndex += 1; setTalkResponse(text.slice(0, nextIndex));
      if (nextIndex < text.length) typingTimerRef.current = window.setTimeout(typeNextCharacter, 20);
      else clearTypingTimer();
    };
    typingTimerRef.current = window.setTimeout(typeNextCharacter, 20);
  }, [clearTypingTimer]);

  const handleSendMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage || loading.talk) return;
    try {
      setLoading('talk', true); setError(null);
      const { intent, data } = await talk(trimmedMessage);
      if (intent === 'search') typeResponseText(data);
      else { setTalkResponse(null); addMemory(data); }
      setMessage('');
    } catch (talkError) {
      console.error('Error talking to API', talkError);
      setError('Something went wrong. Please try again.');
    } finally { setLoading('talk', false); }
  };

  return (
    <aside className="composer-dock" aria-label="Memory assistant">
      <div className="composer-wrap width-container">
        {(talkResponse || error) && <div className={`assistant-response${error ? ' response-error' : ''}`} role="status"><span className="response-avatar">R</span><p>{error ?? talkResponse}</p></div>}
        <form onSubmit={handleSendMessage} className="chat-container">
          <div className="input-wrap">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 0 0-4 12.74V21l4-2 4 2v-5.26A7 7 0 0 0 12 3Z" /></svg>
            <input value={message} onChange={(event) => setMessage(event.target.value)} type="text" name="message" autoComplete="off" aria-label="Add or search a memory" placeholder="Add a memory or ask me anything…" />
          </div>
          <button type="submit" disabled={loading.talk || !message.trim()} aria-label="Send message">
            {loading.talk ? <span className="loader" /> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 14-7-4 14-3-5-7-2Zm7 2 7-9" /></svg>}
          </button>
        </form>
        <p className="composer-hint">Your memories stay in your private workspace.</p>
      </div>
    </aside>
  );
};
