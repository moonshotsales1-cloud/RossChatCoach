import { createContext, useState } from 'react';

export const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [activeSession, setActiveSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [turnCount, setTurnCount] = useState(0);

  function startSession(session, scenario) {
    setActiveSession({ ...session, scenario });
    setMessages([]);
    setTurnCount(0);
  }

  function addMessage(msg) {
    setMessages(prev => [...prev, msg]);
  }

  function incrementTurn() {
    setTurnCount(prev => prev + 1);
  }

  function endSession() {
    setActiveSession(null);
    setMessages([]);
    setTurnCount(0);
  }

  return (
    <SessionContext.Provider value={{
      activeSession, messages, isProcessing, turnCount,
      setActiveSession, setMessages, setIsProcessing, setTurnCount,
      startSession, addMessage, incrementTurn, endSession,
    }}>
      {children}
    </SessionContext.Provider>
  );
}
