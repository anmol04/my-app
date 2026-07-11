import AccordionItem from "./AccordionItem";
import { AccordionProps } from "./types";


const Accordion: React.FC<AccordionProps> = ({items}) => {
    return <div className="accordion">
        {items.map(item => <AccordionItem item={item} />)}
    </div>
};

export default Accordion;