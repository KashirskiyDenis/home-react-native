import { useCallback, useEffect, useRef, useState } from "react";
import { ABORT_TIMEOUT_MS } from "../constants/api";
import { apiRequest, handleError } from "../utils/utils";

export const useRequest = () => {
  const [refreshing, setRefreshing] = useState(false);
  const controllerRef = useRef(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      controllerRef.current?.abort();
    };
  }, []);

  const runRequest = useCallback(
    async ({ endpoint, body, method = "POST", onSuccess, onError }) => {
      controllerRef.current?.abort();

      const controller = new AbortController();
      controllerRef.current = controller;
      let isTimeout = false;

      const timeoutId = setTimeout(() => {
        isTimeout = true;
        controller.abort();
      }, ABORT_TIMEOUT_MS);

      setRefreshing(true);

      const isStale = () =>
        !isMountedRef.current || controllerRef.current !== controller;

      try {
        const response = await apiRequest({
          endpoint,
          body,
          signal: controller.signal,
          method,
        });
        if (isStale()) return;
        onSuccess?.(response);
      } catch (error) {
        if (isStale()) return;
        onError?.(error);
        handleError(error, isTimeout);
      } finally {
        clearTimeout(timeoutId);
        if (!isStale()) {
          controllerRef.current = null;
          setRefreshing(false);
        }
      }
    },
    [],
  );

  return { runRequest, refreshing };
};
