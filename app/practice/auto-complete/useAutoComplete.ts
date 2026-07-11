import { useCallback, useRef } from "react";
import { Result, Suggestion } from "./types";

interface FetchFn {
    (query: string, signal: AbortSignal): Promise<Result>
}

const useAutoComplete = (fetchFn: FetchFn) => {
    const cache = useRef<Map<string, Suggestion[]>>(new Map());
    const controller = useRef<AbortController>(null);

    const search = useCallback(async (query: string) => {
        if (cache.current.has(query)) {
            return cache.current.get(query);
        }

        controller.current?.abort();
        controller.current = new AbortController();

        try {
            const results = await fetchFn(query, controller.current.signal);
            cache.current.set(query, results.users);
            return results.users;
        } catch (error) {
            if ((error as any).name === 'AbortError') return [];
            throw error;
        }

    }, [fetchFn]);

    return search;
};

export default useAutoComplete;