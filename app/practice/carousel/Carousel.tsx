import { trackEvent } from "./api";
import useCarouselController from "./useCarouselController";
import { getResponsiveImage } from "./utils";

interface Props {
    carouselId: string;
}

const Carousel = ({ carouselId }: Props) => {

    const { index, slides, prev, next } = useCarouselController(carouselId);

    const slide = slides[index];

    if (!slide) {
        return <div>Loading...</div>
    }

    return <div
        style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: slide.bgColor
        }}
    >
        <img src={getResponsiveImage(slide.images)} alt={slide.title} style={{ width: '600px', height: '400px', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', left: '20px', bottom: '40px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <h3>{slide.title}</h3>
            <p>{slide.description}</p>
            <button type='button' onClick={() => {
                trackEvent({
                    event: 'click',
                    carouselId,
                    slideId: slide.id,
                    trackingId: slide.tracking.clickId
                });
                window.location.href = slide.cta.url;
            }}>{slide.cta.label}</button>
        </div>
        <button type='button' onClick={prev} style={{ position: 'absolute', top: '48%', left: '12px' }}>{'<'}</button>
        <button type='button' onClick={next} style={{ position: 'absolute', top: '48%', right: '12px' }}>{'>'}</button>
    </div>
};

export default Carousel;