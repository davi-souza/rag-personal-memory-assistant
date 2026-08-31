import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../../AppContext';
import { talk } from '../api';
import './Chat.css';
export const Chat = () => {
  const [response, setResponse] = useState<string | null>(null); const timer = useRef<ReturnType<typeof window.setTimeout>|null>(null); const {loading,setLoading,addMemory}=useContext(AppContext);
  const clear=useCallback(()=>{if(timer.current!==null){window.clearTimeout(timer.current);timer.current=null}},[]); useEffect(()=>clear,[clear]);
  const type=useCallback((text:string)=>{clear();setResponse('');let i=0;const next=()=>{setResponse(text.slice(0,++i));if(i<text.length)timer.current=window.setTimeout(next,20)};timer.current=window.setTimeout(next,20)},[clear]);
  const submit=async(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const form=e.currentTarget;const message=(new FormData(form).get('message') as string).trim();if(!message)return;try{setLoading('talk',true);const {intent,data}=await talk(message);if(intent==='search')type(data);else{setResponse(null);addMemory(data);form.reset()}}catch(error){console.error('Error talking to API',error)}finally{setLoading('talk',false)}};
  return <aside className="composer-wrap" aria-label="Memory assistant">{response!==null&&<div className="assistant-response"><span className="response-icon">R</span><p>{response}</p></div>}<form onSubmit={submit} className="composer"><label className="sr-only" htmlFor="memory-message">Add or search memories</label><input id="memory-message" name="message" placeholder="Add a memory or ask a question…" autoComplete="off"/><button type="submit" disabled={loading.talk} aria-label="Send message">{loading.talk?<span className="loader"/>:<span aria-hidden="true">↑</span>}</button></form><p className="composer-hint">Try “Remember that…” or “When did I…?”</p></aside>;
};
