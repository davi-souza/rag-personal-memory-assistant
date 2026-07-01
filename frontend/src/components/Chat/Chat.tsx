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
    <div className="fixed-chat-container flex-container">
      {talkResponse !== null && (
        <div className="chat-response">
          {talkResponse}
        </div>
      )}
      <form
        onSubmit={handleSendMessage}
        className="width-container chat-container"
      >
        <input type="text" name="message" placeholder="Enter or search a memory..." />
        <button type="submit" disabled={loading.talk}>
          {
            loading.talk
              ? <div className="loader"></div>
              : 'Send'
          }
        </button>
      </form>
    </div>
  );
};
