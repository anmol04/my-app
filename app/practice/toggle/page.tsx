"use client"

import { useState } from "react"
import Toggle from "./Togge"

const Page = () => {
    const [checked, toggleChecked] = useState<boolean>(false);

    //return <Toggle checked={checked} onChange={() => toggleChecked(prev => !prev)} />
    return <Toggle />
}

export default Page