import { CarouselResponse, EventPayload } from "./types"

// [
//     {
//         "id": 1,
//         "name": "Clothes",
//         "slug": "clothes",
//         "image": "https://i.imgur.com/QkIa5tT.jpeg",
//         "creationAt": "2026-04-20T18:36:24.000Z",
//         "updatedAt": "2026-04-20T18:36:24.000Z"
//     },
// ]

export const fetchCarousel = async (carouselId: string, pageToken?: string): Promise<CarouselResponse> => {
    const url = pageToken ? `/api/v1/carousel/${carouselId}?pageToken=${pageToken}` : `/api/v1/carousel/${carouselId}`;
    // const url = 'https://api.escuelajs.co/api/v1/categories'; // dummy api
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Failed to fetch carousel data')
    }

    return response.json();
}


export const trackEvent = (payload: EventPayload) => {
    navigator.sendBeacon('/api/v1/carousel/track', JSON.stringify({ ...payload, timestamp: Date.now() }))
}