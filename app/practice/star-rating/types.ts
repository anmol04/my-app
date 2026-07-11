export interface StarRatingProps {
    totalStars?: number;
    defaultValue?: number; // uncontrolled
    value?: number; // controlled
    onChange?: (value: number) => void;
    size?: number
}