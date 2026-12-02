"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SkewedCarouselItem {
  id: string | number;
  title: string;
  subtitle?: string;
  badge?: string;
  description?: string;
  bullets?: string[];
  tags?: string[];
  icon?: React.ReactNode;
  accentColor?: string;
  image?: string;
  footer?: React.ReactNode;
  data?: Record<string, unknown>;
}

export interface SkewedCarouselProps {
  items: SkewedCarouselItem[];
  initialIndex?: number;
  perspective?: number;
  tiltAngle?: number;
  skewAngle?: number;
  cardWidth?: number;
  cardHeight?: number;
  spread?: number;
  autoplay?: boolean;
  autoplayInterval?: number;
  showNavigation?: boolean;
  showDots?: boolean;
  showPlayPause?: boolean;
  className?: string;
  cardClassName?: string;
  onCardClick?: (item: SkewedCarouselItem, index: number) => void;
  onIndexChange?: (index: number) => void;
  renderItem?: (item: SkewedCarouselItem, index: number, isActive: boolean) => React.ReactNode;
}

export function SkewedCarousel({
  items,
  initialIndex = 0,
  perspective = 1200,
  tiltAngle = 16,
  skewAngle = -2.5,
  cardWidth = 380,
  cardHeight = 440,
  spread = 270,
  autoplay = false,
  autoplayInterval = 5000,
  showNavigation = true,
  showDots = true,
  showPlayPause = false,
  className,
  cardClassName,
  onCardClick,
  onIndexChange,
  renderItem,
}: SkewedCarouselProps) {
  const itemCount = items.length;

  // Virtual index tracks continuous forward/backward progression
  // so items never teleport backwards across the screen when wrapping circularly.
  const [virtualIndex, setVirtualIndex] = useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, items.length - 1))
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [isHovered, setIsHovered] = useState(false);
  const [windowWidth, setWindowWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const containerRef = useRef<HTMLDivElement>(null);

  // Active item index in [0 .. itemCount - 1]
  const currentIndex = itemCount > 0 ? ((virtualIndex % itemCount) + itemCount) % itemCount : 0;

  // Safely notify onIndexChange outside the render cycle
  const onIndexChangeRef = useRef(onIndexChange);
  useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  });

  const prevIndexRef = useRef(currentIndex);
  useEffect(() => {
    if (prevIndexRef.current !== currentIndex) {
      prevIndexRef.current = currentIndex;
      onIndexChangeRef.current?.(currentIndex);
    }
  }, [currentIndex]);

  // Sync index when initialIndex prop changes
  useEffect(() => {
    if (initialIndex !== undefined && initialIndex >= 0 && initialIndex < items.length) {
      setVirtualIndex((curr) => {
        if (itemCount === 0) return 0;
        const currActual = ((curr % itemCount) + itemCount) % itemCount;
        let diff = initialIndex - currActual;
        if (diff === 0) return curr;
        if (diff > itemCount / 2) diff -= itemCount;
        if (diff < -itemCount / 2) diff += itemCount;
        return curr + diff;
      });
    }
  }, [initialIndex, items.length, itemCount]);

  // Window resize listener for responsive dimensions
  useEffect(() => {
    if (typeof window === "undefined") return;
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goToVirtual = useCallback(
    (targetVirtual: number) => {
      if (itemCount <= 0) return;
      setDirection(targetVirtual >= virtualIndex ? 1 : -1);
      setVirtualIndex(targetVirtual);
    },
    [itemCount, virtualIndex]
  );

  const goNext = useCallback(() => {
    if (itemCount <= 0) return;
    setDirection(1);
    setVirtualIndex((curr) => curr + 1);
  }, [itemCount]);

  const goPrev = useCallback(() => {
    if (itemCount <= 0) return;
    setDirection(-1);
    setVirtualIndex((curr) => curr - 1);
  }, [itemCount]);

  const goTo = useCallback(
    (targetIndex: number) => {
      if (itemCount <= 0) return;
      const currActual = ((virtualIndex % itemCount) + itemCount) % itemCount;
      let diff = targetIndex - currActual;
      if (diff > itemCount / 2) diff -= itemCount;
      if (diff < -itemCount / 2) diff += itemCount;
      setDirection(diff >= 0 ? 1 : -1);
      setVirtualIndex((curr) => curr + diff);
    },
    [itemCount, virtualIndex]
  );

  // Autoplay handler
  useEffect(() => {
    if (!isPlaying || isHovered || itemCount <= 1) return;
    const timer = setInterval(() => {
      goNext();
    }, autoplayInterval);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, goNext, autoplayInterval, itemCount]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inViewport) return;

      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  // Mouse wheel & trackpad horizontal scroll support
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let accumulatedDeltaX = 0;
    let isThrottled = false;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;
    let throttleTimer: ReturnType<typeof setTimeout> | null = null;

    const handleWheel = (e: WheelEvent) => {
      const isShift = e.shiftKey;
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      // Recognize horizontal scrolling:
      // 1. Natural horizontal trackpad / tilt wheel (absX > absY)
      // 2. Shift + mouse wheel (universal browser horizontal scroll)
      const isHorizontalScroll = absX > absY || isShift;
      const delta = isShift ? (e.deltaY !== 0 ? e.deltaY : e.deltaX) : e.deltaX;

      if (isHorizontalScroll && Math.abs(delta) > 5) {
        // Prevent default browser history back/forward navigation gesture on horizontal edge swipe
        e.preventDefault();

        accumulatedDeltaX += delta;

        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          accumulatedDeltaX = 0;
        }, 160);

        if (isThrottled) return;

        const threshold = 22;
        if (accumulatedDeltaX > threshold) {
          // Scrolled towards right side -> Advance to next card on the right
          isThrottled = true;
          goNext();
          accumulatedDeltaX = 0;
          if (throttleTimer) clearTimeout(throttleTimer);
          throttleTimer = setTimeout(() => {
            isThrottled = false;
          }, 360);
        } else if (accumulatedDeltaX < -threshold) {
          // Scrolled towards left side -> Return to previous card
          isThrottled = true;
          goPrev();
          accumulatedDeltaX = 0;
          if (throttleTimer) clearTimeout(throttleTimer);
          throttleTimer = setTimeout(() => {
            isThrottled = false;
          }, 360);
        }
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      if (resetTimer) clearTimeout(resetTimer);
      if (throttleTimer) clearTimeout(throttleTimer);
    };
  }, [goNext, goPrev]);

  // Drag handler for touch / mouse swipe
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 25;
    const velocityThreshold = 140;

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      // Swiping left pulls next card from right side into focus
      goNext();
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      // Swiping right pulls previous card from left side into focus
      goPrev();
    }
  };

  // Responsive calculations for optimal screen viewability
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  const effectiveCardWidth = isMobile
    ? Math.min(windowWidth - 36, 330)
    : isTablet
    ? Math.min(cardWidth, 360)
    : cardWidth;

  const effectiveCardHeight = isMobile
    ? Math.min(cardHeight, 430)
    : cardHeight;

  const effectiveSpread = isMobile
    ? Math.min(windowWidth * 0.44, 170)
    : isTablet
    ? Math.min(spread, 230)
    : spread;

  const effectiveTiltAngle = isMobile ? Math.min(tiltAngle, 10) : tiltAngle;

  // Visible virtual slots rendered relative to virtualIndex
  // Slots [-3 .. +3] ensure entering and exiting cards transition smoothly
  // without any wrap-around teleports across the center.
  const slots = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full flex flex-col items-center select-none overflow-x-clip py-2",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-label="Skewed Card Carousel"
    >
      {/* 3D Perspective Stage */}
      <div
        className="relative w-full flex items-start justify-center pt-2 pb-4 overflow-visible"
        style={{
          perspective: `${perspective}px`,
          perspectiveOrigin: "50% 45%",
          height: `${effectiveCardHeight + 20}px`,
        }}
      >
        <motion.div
          className="relative w-full h-full flex items-start justify-center cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.08}
          onDragEnd={handleDragEnd}
        >
          {itemCount > 0 &&
            slots.map((slot) => {
              const slotVirtualIndex = virtualIndex + slot;
              const itemIndex = ((slotVirtualIndex % itemCount) + itemCount) % itemCount;
              const item = items[itemIndex];
              const isActive = slot === 0;

              // Calculate 3D positioning per relative slot
              let xOffset = 0;
              if (Math.abs(slot) === 1) {
                xOffset = slot * effectiveSpread;
              } else if (Math.abs(slot) === 2) {
                xOffset = Math.sign(slot) * (effectiveSpread * 1.82);
              } else if (Math.abs(slot) >= 3) {
                xOffset = Math.sign(slot) * (effectiveSpread * 2.5);
              }

              const yOffset =
                slot === 0 ? 0 : Math.abs(slot) === 1 ? 6 : Math.abs(slot) === 2 ? 14 : 24;
              const rotateY =
                slot === 0
                  ? 0
                  : slot === 1
                  ? -effectiveTiltAngle
                  : slot === -1
                  ? effectiveTiltAngle
                  : -Math.sign(slot) * (effectiveTiltAngle + 8);
              const rotateZ = slot * 1.2;
              const skewY = -slot * skewAngle;
              const scale =
                slot === 0 ? 1 : Math.abs(slot) === 1 ? 0.93 : Math.abs(slot) === 2 ? 0.83 : 0.72;
              const zIndex = 35 - Math.abs(slot) * 7;
              const opacity =
                slot === 0 ? 1 : Math.abs(slot) === 1 ? 0.85 : Math.abs(slot) === 2 ? 0.35 : 0;

              // Smooth initial entrance position for newly mounted boundary slots
              const initialXOffset =
                direction === 1
                  ? xOffset + (Math.abs(slot) >= 2 ? effectiveSpread * 0.6 : 0)
                  : xOffset - (Math.abs(slot) >= 2 ? effectiveSpread * 0.6 : 0);

              return (
                <motion.div
                  key={slotVirtualIndex}
                  className={cn(
                    "absolute top-1 left-1/2 rounded-2xl will-change-transform",
                    cardClassName
                  )}
                  style={{
                    width: `min(calc(100vw - 36px), ${effectiveCardWidth}px)`,
                    height: `${effectiveCardHeight}px`,
                    zIndex,
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    pointerEvents: Math.abs(slot) <= 2 ? "auto" : "none",
                  }}
                  initial={{
                    x: `calc(-50% + ${initialXOffset}px)`,
                    y: `${yOffset}px`,
                    rotateY,
                    rotateZ,
                    skewY,
                    scale: scale * 0.95,
                    opacity: 0,
                  }}
                  animate={{
                    x: `calc(-50% + ${xOffset}px)`,
                    y: `${yOffset}px`,
                    rotateY,
                    rotateZ,
                    skewY,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 28,
                    mass: 0.7,
                  }}
                  onClick={() => {
                    if (isActive) {
                      onCardClick?.(item, itemIndex);
                    } else {
                      goToVirtual(slotVirtualIndex);
                    }
                  }}
                >
                  {/* Card Shell */}
                  {renderItem ? (
                    renderItem(item, itemIndex, isActive)
                  ) : (
                    <div
                      className={cn(
                        "w-full h-full rounded-2xl p-5 sm:p-6 flex flex-col justify-between",
                        "bg-white border backdrop-blur-xl transition-colors duration-150",
                        isActive
                          ? "border-[#061e43]/30 shadow-[0_22px_55px_rgba(6,30,67,0.18)] ring-1 ring-[#061e43]/15"
                          : "border-[#061e43]/10 shadow-[0_10px_25px_rgba(6,30,67,0.06)] hover:border-[#061e43]/20 cursor-pointer"
                      )}
                    >
                      {/* Card Header */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          {item.badge && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10">
                              {item.badge}
                            </span>
                          )}
                          {item.icon && (
                            <div className="w-8 h-8 rounded-xl bg-[#061e43]/5 text-[#061e43] flex items-center justify-center">
                              {item.icon}
                            </div>
                          )}
                        </div>

                        {item.subtitle && (
                          <p className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#2e5994] mb-0.5">
                            {item.subtitle}
                          </p>
                        )}

                        <h3 className="text-base sm:text-lg font-bold text-[#061e43] tracking-tight leading-snug">
                          {item.title}
                        </h3>

                        {item.description && (
                          <p className="text-xs text-[#061e43]/75 mt-1.5 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {/* Card Bullets */}
                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="space-y-1 my-2 text-xs text-[#061e43]/80">
                          {item.bullets.slice(0, 3).map((bullet, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2e5994] mt-1.5 shrink-0" />
                              <span className="line-clamp-1">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Card Footer */}
                      {item.footer && <div className="mt-auto pt-2">{item.footer}</div>}
                    </div>
                  )}
                </motion.div>
              );
            })}
        </motion.div>
      </div>

      {/* Carousel Navigation & Controls */}
      <div className="flex items-center justify-center gap-3 mt-4 sm:mt-5 z-20">
        {showNavigation && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous card"
            className={cn(
              "w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center",
              "bg-white border border-[#061e43]/15 text-[#061e43]",
              "hover:bg-[#061e43] hover:text-white hover:border-[#061e43]",
              "shadow-xs transition-colors duration-150 active:scale-95 cursor-pointer"
            )}
          >
            <ChevronLeft size={16} />
          </button>
        )}

        {showDots && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-[#061e43]/10 backdrop-blur-md shadow-2xs">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-200 cursor-pointer",
                  currentIndex === index
                    ? "w-6 bg-[#061e43]"
                    : "w-1.5 bg-[#061e43]/20 hover:bg-[#061e43]/40"
                )}
              />
            ))}
          </div>
        )}

        {showNavigation && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next card"
            className={cn(
              "w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center",
              "bg-white border border-[#061e43]/15 text-[#061e43]",
              "hover:bg-[#061e43] hover:text-white hover:border-[#061e43]",
              "shadow-xs transition-colors duration-150 active:scale-95 cursor-pointer"
            )}
          >
            <ChevronRight size={16} />
          </button>
        )}

        {showPlayPause && (
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
            className={cn(
              "w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center",
              "bg-white border border-[#061e43]/15 text-[#061e43]",
              "hover:bg-[#061e43]/5 transition-colors duration-150 active:scale-95 cursor-pointer"
            )}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>
        )}
      </div>

      {/* Active Card Indicator / Label */}
      <div className="mt-2 text-center">
        <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-[#061e43]/60 font-semibold inline-flex items-center gap-1.5">
          <span>
            Slide {currentIndex + 1} of {items.length}
          </span>
          <span className="text-[#061e43]/30">·</span>
          <span>Scroll right, swipe or click cards to slide</span>
        </span>
      </div>
    </div>
  );
}

export default SkewedCarousel;
