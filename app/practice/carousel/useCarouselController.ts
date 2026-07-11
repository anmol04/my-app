import { useCallback, useEffect, useRef, useState } from "react";
import { Slide } from "./types";
import { fetchCarousel, trackEvent } from "./api";
import { prefetchImages } from "./prefetch";
import { getResponsiveImage } from "./utils";

const useCarouselController = (carouselId: string) => {
    const [index, setIndex] = useState<number>(0);
    const [slides, setSlides] = useState<Slide[]>([]);
    const [nextPageToken, setNextPageToken] = useState<string>('');
    const [intervalMs, setIntervalMs] = useState<number>(4000);
    let timerRef = useRef<NodeJS.Timeout | null>(null);

    // initial fetch
    useEffect(() => {
        fetchCarousel(carouselId).then(data => {
            setSlides(data.slides);
            setNextPageToken(data.nextPageToken);
            setIntervalMs(data.autoplayIntervalMs);

            prefetchImages(data.slides.slice(0, data.prefetchCount).map(({ images }) => getResponsiveImage(images)));
        });
    }, []);

    const next = useCallback(() => {
        setIndex(prev => (prev + 1) % slides.length);
    }, [slides.length]);

    const prev = useCallback(() => {
        setIndex(prev => (prev - 1 + slides.length) % slides.length);
    }, [slides.length]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown)
    }, []);


    // autoplay
    useEffect(() => {
        if (!slides.length) return;

        timerRef.current = setInterval(() => {
            setIndex(prev => (prev + 1) % slides.length);
        }, intervalMs);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        }

    }, [slides, intervalMs]);

    // prefetch data when user is near end
    useEffect(() => {
        if (index >= slides.length - 2 && nextPageToken) {
            fetchCarousel(carouselId, nextPageToken).then(data => {
                setSlides(prev => [...prev, ...data.slides]);
                setNextPageToken(data.nextPageToken);
                setIntervalMs(data.autoplayIntervalMs);
            });
        }
    }, [index, slides.length, carouselId, nextPageToken]);

    // event tracking
    useEffect(() => {
        const slide = slides[index];

        if (!slide) return;

        trackEvent({
            event: 'impression',
            carouselId,
            slideId: slide.id,
            trackingId: slide.tracking.impressionId
        });
    }, [index, slides, carouselId]);

    return { index, slides, prev, next }

};

export default useCarouselController;


// import { useCallback, useEffect, useRef, useState } from "react";
// import { Slide } from "./types";
// import { fetchCarousel, trackEvent } from "./api";
// import { prefetchImages } from "./prefetch";
// import { getResponsiveImage } from "./utils";

// const useCarouselController = (carouselId: string, autoplay: boolean = true) => {
//     const [index, setIndex] = useState<number>(0);
//     const [slides, setSlides] = useState<Slide[]>([]);
//     const [nextPageToken, setNextPageToken] = useState<string>('');
//     const [intervalMs, setIntervalMs] = useState<number>(4000);

//     const timerRef = useRef<NodeJS.Timeout | null>(null);

//     // ✅ ADDED: single source of truth for pause/resume
//     const isPausedRef = useRef<boolean>(false);

//     const next = useCallback(() => {
//         setIndex(prev => (prev + 1) % slides.length);
//     }, [slides.length]);

//     const prev = useCallback(() => {
//         setIndex(prev => (prev - 1 + slides.length) % slides.length);
//     }, [slides.length]);

//     // initial fetch
//     useEffect(() => {
//         fetchCarousel(carouselId).then(data => {
//             // setSlides(data.slides);
//             // setNextPageToken(data.nextPageToken);
//             // setIntervalMs(data.autoplayIntervalMs);

//             setSlides(data);
//             setNextPageToken('test');
//             setIntervalMs(2000);

//             // prefetchImages(data.slides.slice(0, data.prefetchCount).map(({ images }) => getResponsiveImage(images)));
//         });
//     }, [carouselId]); // ✅ FIXED: missing dependency

//     // prefetch data when user is near end
//     // useEffect(() => {
//     //     if (index >= slides.length - 2 && nextPageToken) {
//     //         fetchCarousel(carouselId, nextPageToken).then(data => {
//     //             setSlides(prev => [...prev, ...data.slides]);
//     //             setNextPageToken(data.nextPageToken);
//     //             setIntervalMs(data.autoplayIntervalMs);
//     //         });
//     //     }
//     // }, [index, slides.length, carouselId, nextPageToken]);

//     // event tracking
//     // useEffect(() => {
//     //     const slide = slides[index];

//     //     if (!slide) return;

//     //     trackEvent({
//     //         event: 'impression',
//     //         carouselId,
//     //         slideId: slide.id,
//     //         trackingId: slide.tracking.impressionId
//     //     });
//     // }, [index, slides, carouselId]);


//     // ✅ NEW: single function that controls timer
//     const startTimer = useCallback(() => {
//         if (timerRef.current) clearInterval(timerRef.current);

//         if (!autoplay || isPausedRef.current || slides.length === 0) return;

//         timerRef.current = setInterval(() => {
//             setIndex(prev => (prev + 1) % slides.length);
//         }, intervalMs);

//     }, [autoplay, slides.length, intervalMs]);

//     // autoplay controller
//     useEffect(() => {
//         startTimer();

//         return () => {
//             if (timerRef.current) clearInterval(timerRef.current);
//         };
//     }, [startTimer]); // ✅ ONLY depends on startTimer


//     useEffect(() => {
//         const handleKeyDown = (e: KeyboardEvent) => {
//             if (e.key === 'ArrowRight') next();
//             if (e.key === 'ArrowLeft') prev();
//         };

//         window.addEventListener('keydown', handleKeyDown);
//         return () => window.removeEventListener('keydown', handleKeyDown)
//     }, [next, prev]); // ✅ FIXED stale closures


//     // ❗ Mouse handlers DO NOT touch timer anymore
//     const handleMouseEnter = () => {
//         isPausedRef.current = true;            // ✅ ONLY flip flag
//         if (timerRef.current) clearInterval(timerRef.current);
//     };

//     const handleMouseLeave = () => {
//         isPausedRef.current = false;           // ✅ ONLY flip flag
//         startTimer();                         // ✅ let central logic decide
//     };

//     return { index, slides, prev, next, handleMouseEnter, handleMouseLeave }
// };

// export default useCarouselController;