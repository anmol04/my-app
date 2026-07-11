interface AccordionItem {
    id: string;
    title: string;
    content: string;
}

export interface AccordionProps {
    items: AccordionItem[];
    allowMultiple?: boolean;
}

export interface AccordionItemProps {
    item: AccordionItem;
    isOpen: boolean;
    onToggle: (id: string) => {};
}