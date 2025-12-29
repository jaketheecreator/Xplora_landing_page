import React from 'react';

const PlaceholderImage = ({ className, text = "Image Placeholder" }) => {
    return (
        <div className={`bg-muted flex items-center justify-center overflow-hidden relative ${className}`}>
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
            <span className="text-muted-foreground text-sm font-medium z-10">{text}</span>
        </div>
    );
};

export default PlaceholderImage;
