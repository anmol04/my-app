interface Image {
    small: string;
    medium: string;
    large: string;
}

export const getResponsiveImage = (images: Image) => {
    const width = window.innerWidth;

    if (width < 600) return images.small;
    if (width < 1024) return images.medium;
    
    return images.large; 
};