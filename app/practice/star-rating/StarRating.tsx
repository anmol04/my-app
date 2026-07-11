import { useState } from "react";
import { StarRatingProps } from "./types";
import "./styles.scss"

const StarRating: React.FC<StarRatingProps> = ({
    totalStars = 5,
    defaultValue = 0,
    value,
    onChange,
    size = 24
}) => {
    const [internalRating, setInternalRating] = useState<number>(defaultValue);
    const [hover, setHover] = useState<number>(0);

    const isControlled = value !== undefined;
    const rating = isControlled ? value : internalRating;

    const handleClick = (value: number) => {
        if (!isControlled) {
            setInternalRating(value);
        }

        onChange?.(value);
    }

    return <main className="star-rating">
        {Array.from({ length: totalStars }, (_, i) => {
            const starValue = i + 1;
            const isFilled = starValue <= (hover || rating);

            return <span
                key={starValue}
                style={{fontSize: size}}
                className={`star ${isFilled ? 'filled' : ''}`}
                onMouseEnter={() => setHover(starValue)}
                onMouseLeave={() => setHover(0)}
                onClick={() => handleClick(starValue)}
            >
                *
            </span>
        })}
    </main>
};

export default StarRating;