import { useEffect, useRef, useState } from "react";
import { CarouselItem } from "./types";

interface Props {
    items: CarouselItem[];
    autoplay?: boolean;
    interval?: number;
}

const ImageCarousel: React.FC<Props> = ({
    items,
    autoplay = true,
    interval = 3000
}) => {
    const [currIndex, setCurrIndex] = useState<number>(0);
    const intervalRef = useRef<NodeJS.Timeout>(null);

    const nextSlide = () => {
        setCurrIndex(prev => (prev + 1) % items.length);
    }

    const prevSlide = () => {
        setCurrIndex(prev => prev === 0 ? items.length - 1 : prev - 1);
    }

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown)
    }, []);


    useEffect(() => {
        if (!autoplay) return;

        intervalRef.current = setInterval(nextSlide, interval);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        }
    }, []);

    const handleMouseEnter = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
    };

    const handleMouseLeave = () => {
        if (autoplay) intervalRef.current = setInterval(nextSlide, interval);
    }

    console.log({currIndex});

    return <div
        className="carousel"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
    >
        <div
            className="carousel__track"
            style={{
                transform: `translateX(-${currIndex * 100}%)`,
            }}
        >
            {items.map((item) => (
                <div className="carousel__slide" key={item.id}>
                    <img src={item.imageUrl} alt={item.alt || "image"} />
                </div>
            ))}
        </div>

        {/* Controls */}
        <button className="carousel__btn prev" onClick={prevSlide}>{'<'}</button>
        <button className="carousel__btn next" onClick={nextSlide}>{'>'}</button>

        {/* Dots */}
        <div className="carousel__dots">
            {items.map((_, index) => (
                <span
                    key={index}
                    className={`dot ${index === currIndex ? "active" : ""
                        }`}
                    onClick={() => setCurrIndex(index)}
                />
            ))}
        </div>
    </div>;
};

export default ImageCarousel;