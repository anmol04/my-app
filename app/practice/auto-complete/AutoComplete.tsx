import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { Result, Suggestion } from "./types";
import useClickOutside from "./useClickOutside";
import useDebounce from "./useDebounce";
import useAutoComplete from "./useAutoComplete";

interface Props {
    fetchFn: (query: string, signal: AbortSignal) => Promise<Result>;
    onSelect: (item: Suggestion) => void;
    placeholder: string;
}

const Autocomplete = ({ fetchFn, onSelect, placeholder = 'Search...' }: Props) => {

    const [query, setQuery] = useState<string>('');
    const [results, setResults] = useState<Suggestion[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [highlightedIndex, setHighlightedIndex] = useState(0);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const containerRef = useRef<HTMLDivElement>(null);

    useClickOutside(containerRef, () => setIsOpen(false));

    const debounceQuery = useDebounce(query);

    const search = useAutoComplete(fetchFn);

    useEffect(() => {
        if (!debounceQuery.trim()) {
            setResults([]);
            setIsOpen(false);
            return;
        }

        setIsLoading(true);
        search(debounceQuery)
            .then(res => {
                setResults(res as Suggestion[]);
                setIsOpen(true);
            })
            .catch(error => console.error(error))
            .finally(() => setIsLoading(false));

    }, [debounceQuery, search]);

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightedIndex(i => Math.min(i + 1, results.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightedIndex(i => Math.max(i - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const item = results[highlightedIndex];
            if (item) {
                onSelect(item);
                setIsOpen(false);
                setQuery(item.firstName);
            }
        } else if (e.key === 'Escape') {
            setIsOpen(false);
        }
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
    }

    return <div ref={containerRef} style={{ width: "300px", position: "relative" }}>
        <input
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            role="combobox"
            aria-expanded={isOpen}
            aria-controls="autocomplete-list"
            aria-activedescendant={`item-${highlightedIndex}`}
            style={{ width: "100%", padding: "8px", border: "1px solid black", borderRadius: '12px', color: "black" }}
        />

        {isOpen && <ul
            id="autocomplete-list"
            role="listbox"
            style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                border: "1px solid black",
                background: "#fff",
                listStyle: "none",
                margin: 0,
                padding: 0,
                maxHeight: "200px",
                overflowY: "auto",
                 borderRadius: '12px',
                zIndex: 1000
            }}
        >
            {isLoading && <li style={{ padding: "8px" }}>Loading...</li>}
            {!isLoading && !results.length && <li style={{ padding: "8px" }}>No Results</li>}

            {results.map((item, index) => <li
                key={item.id}
                id={`item-${index}`}
                role="option"
                aria-selected={index === highlightedIndex}
                onMouseEnter={() => setHighlightedIndex(index)}
                onClick={() => {
                    onSelect(item);
                    setIsOpen(false);
                    setQuery(item.firstName);
                }}
                style={{
                    color: "black",
                    padding: "8px",
                    background:
                        index === highlightedIndex ? "#eee" : "transparent",
                    cursor: "pointer",
                }}
            >
                {item.firstName}
            </li>)}

        </ul>}
    </div>

};

export default Autocomplete;