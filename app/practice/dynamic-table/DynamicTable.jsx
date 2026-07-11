const DynamicTable = ({ data }) => {
    if (!data.length || !Array.isArray(data)) {
        return 'Data is not in required format';
    }

    const headings = Object.keys(data[0]);

    console.log({ headings, data });



    return <table className="border border-collapse border-gray-100">
        <thead>
            <tr>
                {headings.map(title => <th className="border p-1" key={title}>{title}</th>)}
            </tr>
        </thead>
        <tbody>
            {data.length ? data.map((item) => <tr key={item[headings[1]]}>
                {headings.map(id => <td className="border p-1" key={id}>{item[id]}</td>)}
            </tr>) :
                <tr>
                    <td className="border p-1" colSpan={headings.length}>Data is not available</td>
                </tr>
            }
        </tbody>
    </table>
};

export default DynamicTable;