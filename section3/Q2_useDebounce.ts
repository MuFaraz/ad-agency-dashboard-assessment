import { useState, useEffect } from 'react';

/**
 * Section 3 - Q2: useDebounce Custom Hook
 * Delays the update of a value by a given delay.
 * Useful for search inputs and API optimization.
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // Set timeout to update debounced value after delay
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Clear timeout if value changes (or component unmounts)
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);

    return debouncedValue;
}

// Usage Example (in a search component)
/*
const [searchTerm, setSearchTerm] = useState("");
const debouncedSearch = useDebounce(searchTerm, 300);

useEffect(() => {
    if (debouncedSearch) {
        fetchResults(debouncedSearch);
    }
}, [debouncedSearch]);
*/
