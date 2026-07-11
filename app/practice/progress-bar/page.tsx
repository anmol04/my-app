"use client"

import { useState } from "react";
import ProgressBar from "./ProgressBar";


const Page = () => {
    const [progress, setProgress] = useState<number>(0);

    const handleProgress = (type: string) => {
        if (type === 'increase') {
            setProgress(p => Math.min(p + 10, 100));
        } else {
            setProgress(p => Math.max(p - 10, 0));
        }
    }

    return <div className="p-20">
        <ProgressBar value={progress} />

        <div className="my-6 flex gap-4">
            <button type="button" className="p-3 rounded-xl bg-red-500" onClick={() => handleProgress('increase')}>Increase</button>
            <button type="button" className="p-3 rounded-xl bg-green-500" onClick={() => handleProgress('decrease')}>Decrease</button>
        </div>
    </div>
};

export default Page;