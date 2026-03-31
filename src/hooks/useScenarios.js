import { useState, useEffect } from 'react';
import { fetchScenarios } from '../services/scenario.service';

export function useScenarios() {
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadScenarios();
  }, []);

  async function loadScenarios() {
    setLoading(true);
    const { data, error: err } = await fetchScenarios();
    if (err) setError(err);
    else setScenarios(data || []);
    setLoading(false);
  }

  return { scenarios, loading, error, refetch: loadScenarios };
}

export default useScenarios;
