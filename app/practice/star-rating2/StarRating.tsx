import { useState } from "react";
import { StarRatingProps } from "./types";
import "./styles.scss"

const getStarValue = (e: React.MouseEvent<HTMLSpanElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;

    const isHalf = x < rect.width / 2;
    return index + (isHalf ? 0.5 : 1);
}

const StarRating: React.FC<StarRatingProps> = ({
    totalStars = 5,
    defaultValue = 0,
    value,
    onChange,
    size = 24
}) => {
    const [internalRating, setInternalRating] = useState<number>(defaultValue - 1);
    const [hover, setHover] = useState<number>(0);

    const isControlled = value !== undefined;
    const rating = isControlled ? value : internalRating;

    const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>, index: number) => {
        const newHover = getStarValue(e, index);
        setHover(newHover);
    };

    const handleClick = (e: React.MouseEvent<HTMLSpanElement>, index: number) => {
        const newRating = getStarValue(e, index)
        if (!isControlled) {
            setInternalRating(newRating);
        }

        onChange?.(newRating);
    }

    const displayValue = hover || rating;

    return <main className="star-rating">
        {Array.from({ length: totalStars }, (_, i) => {
            const full = displayValue >= i;
            const half = displayValue >= i + 0.5 && displayValue < i + 1;

            return <span
                key={i}
                style={{ fontSize: size }}
                className={`star ${full ? 'full' : ''} ${half ? 'half' : ''}`}
                onMouseMove={(e) => handleMouseMove(e, i)}
                onMouseLeave={() => setHover(0)}
                onClick={(e) => handleClick(e, i)}
            >
                *
            </span>
        })}
    </main>
};

export default StarRating;