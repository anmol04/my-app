"use client";

import "./page.scss";
import { useEffect, useRef, useState } from "react";
import { Props, Suggestion } from "./types";
import { suggestionsMock } from "./mock";

const Autocomplete: React.FC<Props> = () => {
    const [input, setInput] = useState<string>('');
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [activeIndex, setActiveIndex] = useState<number>(-1);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (!containerRef.current?.contains(e.target as Node)) {
                setSuggestions([]);
            }
        };

        document.addEventListener('mousedown', handleClick);

        return () => {
            document.removeEventListener('mousedown', handleClick);
        }
    }, []);

    useEffect(() => {
        const results = suggestionsMock.filter(item => item.label.toLowerCase().includes(input.toLowerCase()));
        setSuggestions(results);
        setActiveIndex(-1);
    }, [input]);



    const handleSelectItem = (label: string) => {
        setInput(label);
        setSuggestions([]);
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'ArrowDown') {
            setActiveIndex(prev => Math.min(prev + 1, suggestions.length - 1));
        } else if (event.key === 'ArrowUp') {
            setActiveIndex(prev => Math.max(prev - 1, 0));
        } else if (event.key === 'Enter' && activeIndex >= 0) {
            setInput(suggestions[activeIndex].label);
            setSuggestions([]);
        }
    }

    return <>
        <div className="container" ref={containerRef}>
            <input
                type="text"
                className="input"
                value={input}
                onFocus={() => setSuggestions(suggestionsMock)}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search fruits..."
            />

            {suggestions.length > 0 &&
                <ul className="suggestions">
                    {suggestions.map((item, index) =>
                        <li
                            key={item.id}
                            className={`${index === activeIndex ? 'active' : ''}`}
                            onClick={() => handleSelectItem(item.label)}
                        >
                            {item.label}
                        </li>)}
                </ul>}
        </div>
    </>
}

export default Autocomplete;