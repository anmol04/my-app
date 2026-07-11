"use client";

import Autocomplete from "./AutoComplete";

const fetchUsers = async (query: string, signal: AbortSignal) => {
    const response = await fetch('https://dummyjson.com/users?limit=10', { signal });
    return response.json();
}

const Page = () => {
    return <div style={{ width: "100%", height: "100vh", background: "wheat", padding: "64px" }}>
        <Autocomplete fetchFn={fetchUsers} placeholder="Search users..." onSelect={(item) => console.log({ item })} />
    </div>
};

export default Page;