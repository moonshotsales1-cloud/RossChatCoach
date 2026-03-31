import { useState, useCallback } from 'react';
import { sendProspectMessage, sendCoachMessage, sendAnalyzerMessage } from '../services/n8n.service';

export function useChat(type = 'prospect') {
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (sessionId, userId, message, scenarioId) => {
    setIsTyping(true);
    setError(null);
    try {
      let result;
      if (type === 'prospect') {
        result = await sendProspectMessage(sessionId, userId, message, scenarioId);
      } else if (type === 'analyzer') {
        result = await sendAnalyzerMessage(sessionId, userId, message, scenarioId);
      } else {
        result = await sendCoachMessage(sessionId, userId, message);
      }
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsTyping(false);
    }
  }, [type]);

  return { sendMessage, isTyping, error, setError };
}

export default useChat;
