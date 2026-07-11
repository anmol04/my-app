import { useRef } from "react";
import { AccordionItemProps } from "./types";

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onToggle }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    return <div className="item">
        <button
            type="button"
            className="header"
            onClick={() => onToggle(item.id)}
            aria-expanded={isOpen}
        >
            {item.title}
            <span className={`arrow ${isOpen ? 'open' : ''}`} />
        </button>

        <div
        ></div>
    </div>
};

export default AccordionItem;