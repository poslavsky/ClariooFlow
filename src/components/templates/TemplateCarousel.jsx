import React, { useState, useRef, useEffect } from 'react';
import TemplateCard from './TemplateCard';

/**
 * Horizontal carousel for template cards with navigation
 */
const TemplateCarousel = ({ templates, onSelectTemplate, activeTemplateId, appliedTemplateId }) => {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [currentPage, setCurrentPage] = useState(0);
    const cardsPerPage = 3; // Approximate cards visible at once
    const totalPages = Math.ceil(templates.length / cardsPerPage);

    const checkScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setCanScrollLeft(scrollLeft > 10);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

            // Calculate current page for dots
            const cardWidth = 360; // card width + gap
            const page = Math.round(scrollLeft / (cardWidth * cardsPerPage));
            setCurrentPage(Math.min(page, totalPages - 1));
        }
    };

    useEffect(() => {
        checkScroll();
        const ref = scrollRef.current;
        if (ref) {
            ref.addEventListener('scroll', checkScroll);
            return () => ref.removeEventListener('scroll', checkScroll);
        }
    }, [templates, totalPages]);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = 360; // card width + gap
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const scrollToPage = (pageIndex) => {
        if (scrollRef.current) {
            const cardWidth = 360;
            scrollRef.current.scrollTo({
                left: pageIndex * cardWidth * cardsPerPage,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="relative">
            {/* Carousel container with arrows inside */}
            <div className="relative group/carousel">
                {/* Left Arrow - Always visible on desktop */}
                <button
                    onClick={() => scroll('left')}
                    disabled={!canScrollLeft}
                    className={`
            hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 
            w-11 h-11 bg-white rounded-full shadow-lg border border-gray-200
            items-center justify-center transition-all duration-200
            ${canScrollLeft
                            ? 'hover:bg-gray-50 hover:shadow-xl hover:scale-105 cursor-pointer'
                            : 'opacity-40 cursor-not-allowed'
                        }
          `}
                >
                    <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Right Arrow - Always visible on desktop */}
                <button
                    onClick={() => scroll('right')}
                    disabled={!canScrollRight}
                    className={`
            hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 
            w-11 h-11 bg-white rounded-full shadow-lg border border-gray-200
            items-center justify-center transition-all duration-200
            ${canScrollRight
                            ? 'hover:bg-gray-50 hover:shadow-xl hover:scale-105 cursor-pointer'
                            : 'opacity-40 cursor-not-allowed'
                        }
          `}
                >
                    <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Gradient masks */}
                <div className={`
          hidden md:block absolute left-0 top-0 bottom-0 w-20 
          bg-gradient-to-r from-gray-50 via-gray-50/80 to-transparent z-10 pointer-events-none
          transition-opacity duration-300 ${canScrollLeft ? 'opacity-100' : 'opacity-0'}
        `} />
                <div className={`
          hidden md:block absolute right-0 top-0 bottom-0 w-20 
          bg-gradient-to-l from-gray-50 via-gray-50/80 to-transparent z-10 pointer-events-none
          transition-opacity duration-300 ${canScrollRight ? 'opacity-100' : 'opacity-0'}
        `} />

                {/* Scrollable container */}
                <div
                    ref={scrollRef}
                    className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 px-1 -mx-1 snap-x snap-mandatory md:snap-none md:px-14"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                    }}
                >
                    {templates.map((template) => (
                        <div key={template.id} className="snap-start">
                            <TemplateCard
                                template={template}
                                onClick={onSelectTemplate}
                                isActive={activeTemplateId === template.id}
                                isApplied={appliedTemplateId === template.id}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Dots indicator */}
            {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-4">
                    {Array.from({ length: totalPages }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => scrollToPage(index)}
                            className={`
                transition-all duration-200 rounded-full
                ${currentPage === index
                                    ? 'w-6 h-2 bg-gray-800'
                                    : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                                }
              `}
                            aria-label={`Go to page ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TemplateCarousel;
