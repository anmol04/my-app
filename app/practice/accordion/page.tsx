import Accordion from "./Accordion";

const data = [
  { id: "1", title: "Item 1", content: "Content 1 Content 1Content 1Content 1Content 1Content 1Content 1Content 1Content 1Content 1Content 1" },
  { id: "2", title: "Item 2", content: "Content 2 Content 2 Content 2 Content 2 Content 2 Content 2 Content 2 Content 2 Content 2 Content 2 Content 2  Content 2  Content 2  Content 2  Content 2  Content 2  Content 2 " },
  { id: "3", title: "Item 3", content: "Content 3 Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3Content 3" },
];

const Page = () => {
  return <Accordion items={data} allowMultiple={true} />;
}

export default Page;