import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../../AppContext';
import { talk } from '../api';
import './Chat.css';

export const Chat = () => {
  const [talkResponse, setTalkResponse] = useState<string | null>(null);
  const typingTimerRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);
  const { loading, setLoading, addMemory } = useContext(AppContext);

  const clearTypingTimer = useCallback(() => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTypingTimer, [clearTypingTimer]);

  const typeResponseText = useCallback((text: string) => {
    clearTypingTimer();
    setTalkResponse('');

    let nextIndex = 0;
    const typeNextCharacter = () => {
      setTalkResponse(text.slice(0, nextIndex + 1));
      nextIndex += 1;

      if (nextIndex < text.length) {
        typingTimerRef.current = window.setTimeout(typeNextCharacter, 30);
        return;
      }

      clearTypingTimer();
    };

    typingTimerRef.current = window.setTimeout(typeNextCharacter, 30);
  }, [clearTypingTimer]);

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const message = (formData.get('message') as string).trim();

    if (!message) {
      return;
    }

    try {
      setLoading('talk', true);
      const { intent, data } = await talk(message);
      if (intent !== 'search') {
        setTalkResponse(null);
        addMemory(data);
        form.reset();
      } else if (intent === 'search') {
        typeResponseText(data);
      }
    } catch (error) {
      console.error('Error talking to API', error);
    } finally {
      setLoading('talk', false);
    }
  };

  return (
    <aside className="fixed-chat-container" aria-label="Memory assistant">
      {talkResponse !== null && (
        <div className="chat-response width-container">
          <div className="response-badge" aria-hidden="true">R</div>
          <p>{talkResponse}</p>
        </div>
      )}
      <form
        onSubmit={handleSendMessage}
        className="width-container chat-container"
      >
        <div className="composer">
          <span className="composer-spark" aria-hidden="true">✦</span>
          <label className="visually-hidden" htmlFor="memory-message">Add or search a memory</label>
          <input
            id="memory-message"
            type="text"
            name="message"
            placeholder="Tell me something to remember…"
            autoComplete="off"
          />
          <button type="submit" disabled={loading.talk} aria-label="Send message">
          {
            loading.talk
              ? <div className="loader"></div>
              : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12 14-7-4 14-3-6-7-1Z" />
                  <path d="m12 13 7-8" />
                </svg>
              )
          }
          </button>
        </div>
        <p className="composer-hint">Press Enter to save or ask</p>
      </form>
    </aside>
  );
};
