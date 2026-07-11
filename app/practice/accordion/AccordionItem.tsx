import React, { useRef, useEffect, useState } from "react";
import { AccordionItemData } from "./types";

interface Props {
  item: AccordionItemData;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

const AccordionItem: React.FC<Props> = ({ item, isOpen, onToggle }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (isOpen) {
      setHeight(`${contentRef.current?.scrollHeight}px`);
    } else {
      setHeight("0px");
    }
  }, [isOpen]);

  return (
    <div className="accordion-item">
      <button
        className="accordion-header"
        onClick={() => onToggle(item.id)}
        aria-expanded={isOpen}
      >
        {item.title}
        <span className={`arrow ${isOpen ? "open" : ""}`} />
      </button>

      <div
        ref={contentRef}
        className="accordion-content"
        style={{ maxHeight: height }}
      >
        <div className="accordion-body">{item.content}</div>
      </div>
    </div>
  );
};

export default AccordionItem;