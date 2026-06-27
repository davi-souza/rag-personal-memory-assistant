import React, { useContext, useState, useEffect, useCallback } from 'react';
import { AppContext } from '../../AppContext';
import { talk } from '../api';
import './Chat.css';

export const Chat = () => {
  const [talkResponse, setTalkResponse] = useState<string | null>(null);
  const { loading, setLoading, addMemory } = useContext(AppContext);

  const typeResponseText = useCallback(async (text: string) => {
    const timer = setInterval(() => {
      setTalkResponse((prev: string) => {
        const nextIndex = prev.length;
        if (nextIndex >= text.length) {
          clearInterval(timer);
          return prev;
        }
        return `${prev}${text.charAt(nextIndex)}`;
      });
    }, 30);
  }, [setTalkResponse]);

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget
    const formData = new FormData(form)
    const message = (formData.get('message') as string).trim();

    if (!message) {
      return;
    }

    try {
      setLoading('talk');
      const { intent, data } = await talk(message);
      if (intent === 'record') {
        setTalkResponse(null);
        addMemory(data);
        form.reset();
      } else if (intent === 'search') {
        setTalkResponse('');
        typeResponseText(data);
      }
    } catch (error) {
      console.error('>> error talking to API', error);
    } finally {
      setLoading('talk');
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
        <button type="submit" disabled={loading?.talk}>
          {
            loading?.talk
              ? <div className="loader"></div>
              : 'Send'
          }
        </button>
      </form>
    </div>
  );
};
