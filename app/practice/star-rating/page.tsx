"use client"

import { useState } from "react";
import StarRating from "./StarRating";

const Page = () => {
    const [rating, setRating] = useState<number>(0);
    // return <StarRating value={rating} onChange={val => setRating(val)}/>
    return <StarRating defaultValue={2} />
};

export default Page;