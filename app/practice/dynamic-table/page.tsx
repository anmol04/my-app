import DynamicTable  from "./DynamicTable";

const Page = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10&_page=1');
    const data = await response.json();

    return <DynamicTable data={data} />
};

export default Page;