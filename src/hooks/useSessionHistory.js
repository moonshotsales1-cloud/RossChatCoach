import { useState, useEffect } from 'react';
import { fetchSessionHistory } from '../services/session.service';
import useAuth from './useAuth';

export function useSessionHistory() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) loadHistory();
  }, [user]);

  async function loadHistory() {
    setLoading(true);
    const { data, error: err } = await fetchSessionHistory(user?.id);
    if (err) setError(err);
    else setSessions(data || []);
    setLoading(false);
  }

  return { sessions, loading, error, refetch: loadHistory };
}

export default useSessionHistory;
