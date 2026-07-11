export interface CarouselResponse {
    carouselId: string;
    version: string;
    autoplayIntervalMs: number;
    slidesPerView: number;
    prefetchCount: number;
    totalSlides: number;
    slides: Slide[];
    nextPageToken: string;
}

export interface Slide {
    id: string;
    order: number;
    title: string;
    description: string;
    cta: {
        label: string;
        url: string;
    },
    images: {
        small: string;
        medium: string;
        large: string;
    }
    bgColor: string;
    tracking: {
        impressionId: string;
        clickId: string;
    }
}

export interface EventPayload {
    event: 'impression' | 'click' | 'swipe';
    carouselId: string;
    slideId: string;
    trackingId: string;
}