import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: Boolean(url), error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    let active = true;
    setState((current) => ({ ...current, loading: true, error: null }));

    api(url)
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((problem) => active && setState({ data: null, loading: false, error: problem.message }));

    return () => { active = false; };
  }, [url, attempt]);

  const retry = useCallback(() => setAttempt((current) => current + 1), []);
  return { ...state, retry };
}

export function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const errors = validate(values);

  const bind = (name) => ({
    value: values[name],
    onChange: (event) => setValues((current) => ({ ...current, [name]: event.target.value })),
    onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
  });

  const touchAll = () => setTouched(Object.fromEntries(Object.keys(values).map((key) => [key, true])));
  const setField = (name, value) => setValues((current) => ({ ...current, [name]: value }));

  return {
    values,
    setValues,
    setField,
    bind,
    error: (name) => (touched[name] ? errors[name] : undefined),
    touchAll,
    valid: Object.keys(errors).length === 0,
  };
}
