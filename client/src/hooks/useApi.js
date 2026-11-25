import { useCallback, useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";

// Loads data from a public API endpoint each time the url changes
const useApi = (url) => {
    const { axios } = useAppContext();
    const [state, setState] = useState({ url: null, data: null, error: null });
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const load = async () => {
            try {
                const { data } = await axios.get(url, { signal: controller.signal });
                if (!data.success) throw new Error(data.message);
                setState({ url, data, error: null });
            } catch (error) {
                if (controller.signal.aborted) return;
                setState({ url, data: null, error: { notFound: error.response?.status === 404 } });
            }
        };

        load();
        return () => controller.abort();
    }, [axios, url, attempt]);

    const retry = useCallback(() => {
        setState({ url: null, data: null, error: null });
        setAttempt((count) => count + 1);
    }, []);

    // Results for a previous url are never shown as the current ones
    const isCurrent = state.url === url;

    return {
        loading: !isCurrent,
        data: isCurrent ? state.data : null,
        error: isCurrent ? state.error : null,
        retry,
    };
};

export default useApi;
