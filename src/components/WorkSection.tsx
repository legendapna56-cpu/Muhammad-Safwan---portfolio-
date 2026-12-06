import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Frame,
  Hexagon,
  LayoutGrid,
  MailCheck,
  Maximize2,
  Palette,
  Presentation,
  Share2,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { TouchText } from './TouchText';

interface WorkCategory {
  id: string;
  indexLabel: string;
  name: string;
  ratio: string;
  slotCount: number;
}

interface StoredProjectSlot {
  title: string;
  dataUrl: string;
  width: number;
  height: number;
}

interface ReleasedCard {
  seq: number;
  slotKey: string;
  title: string;
  categoryName: string;
  stored: StoredProjectSlot | null;
  dir: 'next' | 'prev';
  startX: number;
  startY: number;
  startRotate: number;
}

interface WorkSectionProps {
  onRequestSimilar: (categoryName: string, projectName: string) => void;
}

const WORK_CATEGORIES: WorkCategory[] = [
  { id: 'logo-design', indexLabel: '01', name: 'Logo Design', ratio: '1:1', slotCount: 5 },
  { id: 'thumbnail-design', indexLabel: '02', name: 'Thumbnail Design', ratio: '16:9', slotCount: 8 },
  { id: 'brand-identity', indexLabel: '03', name: 'Brand Identity', ratio: '1:1', slotCount: 5 },
  { id: 'social-media-design', indexLabel: '04', name: 'Social Media Design', ratio: '4:5', slotCount: 5 },
  { id: 'poster-design', indexLabel: '05', name: 'Poster Design', ratio: '3:4', slotCount: 5 },
  { id: 'wedding-invitation', indexLabel: '06', name: 'Wedding Invitation', ratio: '3:4', slotCount: 4 },
  { id: 'promotional-design', indexLabel: '07', name: 'Promotional Design', ratio: '4:5', slotCount: 3 },
  { id: 'banner-cover', indexLabel: '08', name: 'Banner & Cover', ratio: '16:9', slotCount: 5 },
  { id: 'presentation-design', indexLabel: '09', name: 'Presentation Design', ratio: '16:9', slotCount: 5 },
  { id: 'ai-visuals', indexLabel: '10', name: 'AI Visual Concepts', ratio: '1:1', slotCount: 5 },
];

const DEFAULT_WORK_SLOTS: Record<string, StoredProjectSlot> = {
  // 02 · Thumbnail Design (8 slots)
  'thumbnail-design-slot-1': {
    title: 'Skyline Waterslide Challenge',
    dataUrl: '/assets/aistudio/Man_sliding_down_yellow_waterslide_11418940_3b16aee0.jpg',
    width: 16,
    height: 9,
  },
  'thumbnail-design-slot-2': {
    title: 'Such A Shame — Cricket Reaction',
    dataUrl: '/assets/aistudio/Three_men_reacting_in_stadium_edfcb37d_12b29fee.jpg',
    width: 16,
    height: 9,
  },
  'thumbnail-design-slot-3': {
    title: 'Titanic Se 3 Guna Bara Ship Ghayab',
    dataUrl: '/assets/aistudio/Cargo_ship_cruising_on_ocean_3af6a276_17d934dc.jpg',
    width: 16,
    height: 9,
  },
  'thumbnail-design-slot-4': {
    title: 'GTA VI — My First Robbery #9',
    dataUrl: '/assets/aistudio/Creating_a_YouTube_gaming_thumbnail_259a9835_86046611.jpg',
    width: 16,
    height: 9,
  },
  'thumbnail-design-slot-5': {
    title: 'No Way Out — The Ultimate Test',
    dataUrl: '/assets/aistudio/Contestant_pointing_at_obstacle___9226b29e_53a8438c.jpg',
    width: 16,
    height: 9,
  },
  'thumbnail-design-slot-6': {
    title: 'One Game. One Legend.',
    dataUrl: '/assets/aistudio/Football_thumbnail_design_prompt_0acdf89f_1675b944.jpg',
    width: 16,
    height: 9,
  },
  'thumbnail-design-slot-7': {
    title: 'DP World ILT20 — Vipers vs Warriorz',
    dataUrl: '/assets/aistudio/Cricket_players_posing_for_thumb__50bb0925_02858f56.jpg',
    width: 16,
    height: 9,
  },
  'thumbnail-design-slot-8': {
    title: 'I Found It! — Treasure Discovery',
    dataUrl: '/assets/aistudio/Character_discovering_glowing_tr__3176bd51_8e889b0b.jpg',
    width: 16,
    height: 9,
  },

  // 04 · Social Media Design (12, 3, 13, 14, 17)
  'social-media-design-slot-1': {
    title: 'Digital Marketing Agency — Smart Ideas',
    dataUrl: '/assets/aistudio/Digital_marketing_agency_social___e714626b_3b171bff.jpg',
    width: 4,
    height: 5,
  },
  'social-media-design-slot-2': {
    title: 'Digital Marketing Agency — Guest Speaker',
    dataUrl: '/assets/aistudio/Social_media_post_design_4bf5fefc_78e68072.jpg',
    width: 4,
    height: 5,
  },
  'social-media-design-slot-3': {
    title: '70K Followers Celebration Post',
    dataUrl: '/assets/aistudio/Social_media_follower_milestone___05d20834_44dff845.jpg',
    width: 4,
    height: 5,
  },
  'social-media-design-slot-4': {
    title: 'Big Sale Up To 70% Off Post',
    dataUrl: '/assets/aistudio/Woman_posing_for_sale_promotion_dadb54ed_141b36d9.jpg',
    width: 4,
    height: 5,
  },
  'social-media-design-slot-5': {
    title: 'Digital Marketing Agency — Services Post',
    dataUrl: '/assets/aistudio/unnamed__6__1cdec58d.jpg',
    width: 4,
    height: 5,
  },

  // 06 · Wedding Invitation (10, 11, 15, 16)
  'wedding-invitation-slot-1': {
    title: 'Aarohi & Rohit — Wedding Invitation',
    dataUrl: '/assets/aistudio/Wedding_invitation_card_design_54b4602a_30926d9c.jpg',
    width: 3,
    height: 4,
  },
  'wedding-invitation-slot-2': {
    title: 'Aaroon & Olivia — Floral Wedding Card',
    dataUrl: '/assets/aistudio/Wedding_invitation_card_design_020bfd9a_50b73506.jpg',
    width: 3,
    height: 4,
  },
  'wedding-invitation-slot-3': {
    title: 'Shaha Nur & Layla Ahmad — Nikah Invitation',
    dataUrl: '/assets/aistudio/Wedding_invitation_card_design_5d71c1a9_84b0645e.jpg',
    width: 3,
    height: 4,
  },
  'wedding-invitation-slot-4': {
    title: 'Bilal Naveed & Asma Zahid — Walima Card',
    dataUrl: '/assets/aistudio/Wedding_invitation_card_design_4e8f15c4_4898a701.jpg',
    width: 3,
    height: 4,
  },

  // 07 · Promotional Design (1, 2, 4) — replaces Packaging Design
  'promotional-design-slot-1': {
    title: '50% OFF Buy One Get One Coupon',
    dataUrl: '/assets/aistudio/Creating_promotional_coupon_design_25dd76ab_2_13a0dca6.jpg',
    width: 16,
    height: 10,
  },
  'promotional-design-slot-2': {
    title: 'Save 25% Off Special Discount Coupon',
    dataUrl: '/assets/aistudio/Coupon_design_layout_3e584a19_8f912a83.jpg',
    width: 4,
    height: 5,
  },
  'promotional-design-slot-3': {
    title: '10% Discount Shopping Card',
    dataUrl: '/assets/aistudio/Discount_shopping_card_design_aba274d1_6b67ca30.jpg',
    width: 4,
    height: 5,
  },

  // 08 · Banner & Cover (5, 6, 7, 8, 9)
  'banner-cover-slot-1': {
    title: 'Corporate Banner — Cityscape Frame',
    dataUrl: '/assets/aistudio/Corporate_banner_design_layout_cfefbcd0_3312ec89.jpg',
    width: 16,
    height: 9,
  },
  'banner-cover-slot-2': {
    title: 'Corporate Banner — Wave Layout',
    dataUrl: '/assets/aistudio/Corporate_banner_design_text_layout_5260b9d6_a69f4f27.jpg',
    width: 16,
    height: 9,
  },
  'banner-cover-slot-3': {
    title: 'Modern Horizontal Banner Set',
    dataUrl: '/assets/aistudio/Create_modern_horizontal_banners_8097a54b_c0097acb.jpg',
    width: 16,
    height: 9,
  },
  'banner-cover-slot-4': {
    title: 'Adventure Is Calling — Mountain Travel Banner',
    dataUrl: '/assets/aistudio/Travel_web_banner_layout_design_ae3ee241_bb87eef5.jpg',
    width: 16,
    height: 9,
  },
  'banner-cover-slot-5': {
    title: 'Adventure Is Calling — Travel Web Banner',
    dataUrl: '/assets/aistudio/Web_banner_for_travel_industry_b8f729e3_b03c4b46.jpg',
    width: 16,
    height: 9,
  },
};

const renderCategoryGraphic = (categoryId: string, selected: boolean) => {
  const iconCls = `h-6 w-6 transition-transform duration-200 ${
    selected ? 'text-white scale-105' : 'text-[#F39A55] group-hover:text-white'
  }`;

  switch (categoryId) {
    case 'logo-design':
      return <Hexagon className={iconCls} strokeWidth={1.75} />;
    case 'thumbnail-design':
      return <Film className={iconCls} strokeWidth={1.75} />;
    case 'brand-identity':
      return <Palette className={iconCls} strokeWidth={1.75} />;
    case 'social-media-design':
      return <Share2 className={iconCls} strokeWidth={1.75} />;
    case 'poster-design':
      return <Frame className={iconCls} strokeWidth={1.75} />;
    case 'wedding-invitation':
      return <MailCheck className={iconCls} strokeWidth={1.75} />;
    case 'promotional-design':
      return <Tag className={iconCls} strokeWidth={1.75} />;
    case 'banner-cover':
      return <LayoutGrid className={iconCls} strokeWidth={1.75} />;
    case 'presentation-design':
      return <Presentation className={iconCls} strokeWidth={1.75} />;
    default:
      return <Sparkles className={iconCls} strokeWidth={1.75} />;
  }
};

export const WorkSection: React.FC<WorkSectionProps> = ({ onRequestSimilar }) => {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [slotsData, setSlotsData] = useState<Record<string, StoredProjectSlot>>(DEFAULT_WORK_SLOTS);
  const [detailOpen, setDetailOpen] = useState(false);
  const [releasedCards, setReleasedCards] = useState<ReleasedCard[]>([]);

  // Subtle 3D tilt hover & pointer drag state
  const [tilt, setTilt] = useState<{ rotateX: number; rotateY: number; active: boolean }>({
    rotateX: 0,
    rotateY: 0,
    active: false,
  });
  const [dragState, setDragState] = useState<{
    active: boolean;
    x: number;
    y: number;
    rotate: number;
  }>({ active: false, x: 0, y: 0, rotate: 0 });

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const didDragRef = useRef(false);
  const releaseSeqRef = useRef(0);

  const activeCategory = WORK_CATEGORIES[activeCategoryIdx];
  const currentSlotKey = `${activeCategory.id}-slot-${activeProjectIdx + 1}`;
  const currentStored = slotsData[currentSlotKey] ?? null;
  const getSlotTitle = (slotIdx: number, stored?: StoredProjectSlot | null) =>
    stored?.title || `${activeCategory.name} — Project ${String(slotIdx + 1).padStart(2, '0')}`;
  const currentTitle = getSlotTitle(activeProjectIdx, currentStored);

  const syncSlotDimensions = (slotKey: string, nw: number, nh: number) => {
    if (nw <= 0 || nh <= 0) return;
    setSlotsData((prev) => {
      const existing = prev[slotKey];
      if (!existing || (existing.width === nw && existing.height === nh)) {
        return prev;
      }
      return {
        ...prev,
        [slotKey]: { ...existing, width: nw, height: nh },
      };
    });
  };

  useEffect(() => {
    if (!detailOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailOpen(false);
      if (e.key === 'ArrowLeft') handlePrevProject();
      if (e.key === 'ArrowRight') handleNextProject();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleCategoryChange = (idx: number) => {
    setActiveCategoryIdx(idx);
    setActiveProjectIdx(0);
    setReleasedCards([]);
    setTilt({ rotateX: 0, rotateY: 0, active: false });
    setDragState({ active: false, x: 0, y: 0, rotate: 0 });
    const btn = trackRef.current?.querySelector<HTMLButtonElement>(`[data-cat-idx="${idx}"]`);
    btn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  const handlePrevCategory = () => {
    const nextIdx =
      activeCategoryIdx === 0 ? WORK_CATEGORIES.length - 1 : activeCategoryIdx - 1;
    handleCategoryChange(nextIdx);
  };

  const handleNextCategory = () => {
    const nextIdx =
      activeCategoryIdx === WORK_CATEGORIES.length - 1 ? 0 : activeCategoryIdx + 1;
    handleCategoryChange(nextIdx);
  };

  const triggerCardTransition = (
    dir: 'next' | 'prev',
    releaseOrigin?: { x: number; y: number; rotate: number }
  ) => {
    const seq = ++releaseSeqRef.current;
    const outgoingCard: ReleasedCard = {
      seq,
      slotKey: currentSlotKey,
      title: currentTitle,
      categoryName: activeCategory.name,
      stored: currentStored,
      dir,
      startX: releaseOrigin?.x ?? 0,
      startY: releaseOrigin?.y ?? 0,
      startRotate: releaseOrigin?.rotate ?? 0,
    };

    setReleasedCards((prev) => [...prev.slice(-2), outgoingCard]);
    setTilt({ rotateX: 0, rotateY: 0, active: false });

    setActiveProjectIdx((prev) => {
      if (dir === 'next') {
        return prev === activeCategory.slotCount - 1 ? 0 : prev + 1;
      }
      return prev === 0 ? activeCategory.slotCount - 1 : prev - 1;
    });

    window.setTimeout(() => {
      setReleasedCards((prev) => prev.filter((item) => item.seq !== seq));
    }, 520);
  };

  const handlePrevProject = (releaseOrigin?: { x: number; y: number; rotate: number }) => {
    triggerCardTransition('prev', releaseOrigin);
  };

  const handleNextProject = (releaseOrigin?: { x: number; y: number; rotate: number }) => {
    triggerCardTransition('next', releaseOrigin);
  };

  // Desktop subtle 3D tilt hover (only when not dragging)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-py * 6.5).toFixed(2)),
      rotateY: Number((px * 6.5).toFixed(2)),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!dragState.active) {
      setTilt({ rotateX: 0, rotateY: 0, active: false });
    }
  };

  // Unified touch & mouse drag swipe handlers on front card
  const handleCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const targetEl = e.target as HTMLElement;
    if (targetEl.closest('button, a, [data-no-card-drag="true"]')) {
      return;
    }

    didDragRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      pointerId: e.pointerId,
    };
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - start.x;
    const rawDy = e.clientY - start.y;
    const distance = Math.hypot(rawDx, rawDy);

    if (!didDragRef.current && distance > 8) {
      didDragRef.current = true;
      setTilt({ rotateX: 0, rotateY: 0, active: false });
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic events
      }
    }

    if (didDragRef.current) {
      const clampedX = Math.max(-68, Math.min(68, rawDx * 0.45));
      const clampedY = Math.max(-52, Math.min(64, rawDy * 0.45));
      const tiltRot = Math.max(-6, Math.min(6, rawDx * 0.045 - rawDy * 0.025));

      setDragState({
        active: true,
        x: clampedX,
        y: clampedY,
        rotate: tiltRot,
      });
    }
  };

  const finishCardDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - start.x;
    const rawDy = e.clientY - start.y;
    const currentOrigin = { x: dragState.x, y: dragState.y, rotate: dragState.rotate };

    dragStartRef.current = null;
    setDragState({ active: false, x: 0, y: 0, rotate: 0 });

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    if (cancelled || !didDragRef.current) return;

    const absX = Math.abs(rawDx);
    const absY = Math.abs(rawDy);

    if (absY >= absX && absY >= 34) {
      if (rawDy < 0) {
        handleNextProject(currentOrigin);
      } else {
        handlePrevProject(currentOrigin);
      }
    } else if (absX > absY && absX >= 42) {
      if (rawDx < 0) {
        handleNextProject(currentOrigin);
      } else {
        handlePrevProject(currentOrigin);
      }
    }

    window.setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  const getDefaultAspectClass = (ratio: string) => {
    switch (ratio) {
      case '16:9':
        return 'aspect-video max-w-[330px] sm:max-w-[540px]';
      case '4:5':
        return 'aspect-[4/5] max-w-[290px] sm:max-w-[330px]';
      case '3:4':
        return 'aspect-[3/4] max-w-[290px] sm:max-w-[320px]';
      default:
        return 'aspect-square max-w-[300px] sm:max-w-[360px]';
    }
  };

  const getContainerWidthClass = (ratio: string) => {
    switch (ratio) {
      case '16:9':
        return 'max-w-[330px] sm:max-w-[540px]';
      case '4:5':
        return 'max-w-[290px] sm:max-w-[330px]';
      case '3:4':
        return 'max-w-[290px] sm:max-w-[320px]';
      default:
        return 'max-w-[300px] sm:max-w-[360px]';
    }
  };

  const getDepthPose = (depth: number) => {
    switch (depth) {
      case 0:
        return {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          opacity: 1,
          zIndex: 30,
        };
      case 1:
        return {
          x: 15,
          y: 10,
          rotate: 3.4,
          scale: 0.955,
          opacity: 1,
          zIndex: 20,
        };
      case 2:
        return {
          x: -14,
          y: 18,
          rotate: -3.2,
          scale: 0.915,
          opacity: 0.92,
          zIndex: 10,
        };
      case 3:
        return {
          x: 6,
          y: 23,
          rotate: 1.8,
          scale: 0.88,
          opacity: 0.55,
          zIndex: 5,
        };
      default:
        return {
          x: -4,
          y: 26,
          rotate: -1.2,
          scale: 0.85,
          opacity: 0,
          zIndex: 2,
        };
    }
  };

  const renderCardFace = (
    slotKey: string,
    slotTitle: string,
    stored: StoredProjectSlot | null,
    isFrontInteractive: boolean
  ) => (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-[#181818]">
      {stored?.dataUrl ? (
        <div className="relative h-full w-full overflow-hidden bg-[#181818]">
          <img
            src={stored.dataUrl}
            alt={slotTitle}
            referrerPolicy="no-referrer"
            draggable={false}
            onLoad={(e) => {
              syncSlotDimensions(
                slotKey,
                e.currentTarget.naturalWidth,
                e.currentTarget.naturalHeight
              );
            }}
            className={`block h-full w-full object-contain select-none transition-transform duration-300 ease-out ${
              isFrontInteractive ? 'group-hover:scale-[1.03]' : 'opacity-55'
            }`}
          />
        </div>
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center border border-white/12 bg-[#181818] px-6 py-10 text-center transition-transform duration-300 ease-out ${
            isFrontInteractive ? 'group-hover:scale-[1.02]' : 'opacity-80'
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E87524]/45 bg-[#303030] text-[#F39A55]">
            <Frame className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <p className="mt-3.5 font-serif text-base font-semibold text-[#F5F5F5]">
            {activeCategory.name}
          </p>
          <p className="mt-1 max-w-[230px] font-sans text-xs text-[#BDBDBD]">
            Curated project showcase frame
          </p>
        </div>
      )}

      {/* Bottom Title Overlay with Subtle Dark Gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#181818]/92 via-[#181818]/55 to-transparent px-4 py-4 sm:px-5 sm:py-5 text-left">
        <div
          className={`min-w-0 ${isFrontInteractive ? 'pointer-events-auto' : ''}`}
          data-no-card-drag={isFrontInteractive ? 'true' : undefined}
          onClick={
            isFrontInteractive
              ? (e) => {
                  e.stopPropagation();
                }
              : undefined
          }
        >
          {isFrontInteractive ? (
            <TouchText
              as="p"
              direction="up"
              variant="title"
              className="truncate font-serif text-base sm:text-lg font-semibold text-[#F5F5F5]"
            >
              {slotTitle}
            </TouchText>
          ) : (
            <p className="truncate font-serif text-base sm:text-lg font-semibold text-[#F5F5F5]/80">
              {slotTitle}
            </p>
          )}
          <p className="mt-0.5 font-sans text-[11px] text-[#BDBDBD]">
            {activeCategory.name}
          </p>
        </div>

        {isFrontInteractive && (
          <button
            type="button"
            data-no-card-drag="true"
            onClick={(e) => {
              e.stopPropagation();
              setDetailOpen(true);
            }}
            aria-label={`Inspect ${slotTitle}`}
            className="pointer-events-auto inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#303030]/90 text-[#F5F5F5] transition-colors hover:bg-[#E87524] cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section
      id="work"
      className="scroll-mt-16 overflow-x-clip bg-[#242424] text-[#F5F5F5] py-16 sm:py-20 lg:py-24 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="down" distancePx={20}>
          <div className="mx-auto max-w-2xl text-center">
            <TouchText
              as="h2"
              direction="down"
              variant="heading"
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]"
            >
              MY WORK
            </TouchText>
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#E87524]"
            />
            <TouchText
              as="p"
              direction="up"
              variant="body"
              className="mt-4 font-sans text-sm sm:text-base text-[#BDBDBD]"
            >
              Creative designs crafted with attention to detail, visual identity and professional
              presentation.
            </TouchText>
          </div>
        </ScrollReveal>

        {/* 1. Horizontally Scrollable Project Category Selector */}
        <ScrollReveal direction="left" delayMs={50} distancePx={24}>
          <div
            ref={trackRef}
            className="no-scrollbar mt-10 flex items-start gap-4 sm:gap-5 overflow-x-auto pb-3 px-1 scroll-smooth lg:justify-start"
            aria-label="Project categories"
          >
            {WORK_CATEGORIES.map((category, idx) => {
              const isSelected = idx === activeCategoryIdx;
              return (
                <button
                  key={category.id}
                  data-cat-idx={idx}
                  type="button"
                  onClick={() => handleCategoryChange(idx)}
                  className="group flex w-[88px] shrink-0 flex-col items-center text-center cursor-pointer"
                >
                  <div
                    className={`relative flex h-[68px] w-[68px] items-center justify-center rounded-full p-1 transition-all duration-200 ${
                      isSelected
                        ? 'border-2 border-[#E87524] bg-[#303030] shadow-md'
                        : 'border border-white/15 bg-[#181818] group-hover:border-[#E87524]/70'
                    }`}
                  >
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-full transition-colors ${
                        isSelected
                          ? 'bg-[#E87524]'
                          : 'bg-[#242424] group-hover:bg-[#303030]'
                      }`}
                    >
                      {renderCategoryGraphic(category.id, isSelected)}
                    </div>
                  </div>

                  <span
                    className={`mt-2.5 font-sans text-xs leading-tight transition-colors ${
                      isSelected
                        ? 'font-semibold text-[#F5F5F5]'
                        : 'text-[#BDBDBD] group-hover:text-[#F5F5F5]'
                    }`}
                  >
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 2. Category Header & Circular Prev/Next Category Arrows */}
        <ScrollReveal direction="right" delayMs={70} distancePx={22}>
          <div className="mx-auto mt-6 flex max-w-xl items-center justify-between gap-4 border-t border-white/10 pt-7">
            <button
              type="button"
              onClick={handlePrevCategory}
              aria-label="Previous project category"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E87524]/70 bg-[#181818] text-[#F39A55] transition-all duration-150 hover:border-[#E87524] hover:bg-[#E87524] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="text-center min-w-0">
              <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#F39A55] tabular-nums">
                {activeCategory.indexLabel} / {String(WORK_CATEGORIES.length).padStart(2, '0')}
              </p>
              <TouchText
                as="h3"
                direction="up"
                variant="title"
                className="mt-1 truncate font-serif text-xl sm:text-2xl font-semibold text-[#F5F5F5]"
              >
                {activeCategory.name}
              </TouchText>
              <p className="mt-0.5 font-sans text-xs text-[#BDBDBD] tabular-nums">
                Image ratio {activeCategory.ratio}
              </p>
            </div>

            <button
              type="button"
              onClick={handleNextCategory}
              aria-label="Next project category"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E87524]/70 bg-[#181818] text-[#F39A55] transition-all duration-150 hover:border-[#E87524] hover:bg-[#E87524] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </ScrollReveal>

        {/* 3. Main Swipeable Layered Photo-Stack Deck */}
        <div className="mt-9 flex flex-col items-center">
          <ScrollReveal direction="up" scaleFrom={0.96} distancePx={24} className="w-full">
            <div
              className={`group/stack relative w-full mx-auto ${
                currentStored
                  ? getContainerWidthClass(activeCategory.ratio)
                  : getDefaultAspectClass(activeCategory.ratio)
              }`}
              style={{
                perspective: '1100px',
                ...(currentStored
                  ? { aspectRatio: `${currentStored.width} / ${currentStored.height}` }
                  : {}),
              }}
            >
              {/* Persistent Ordered Stack of All Category Project Cards */}
              {Array.from({ length: activeCategory.slotCount }, (_, slotIdx) => {
                const slotKey = `${activeCategory.id}-slot-${slotIdx + 1}`;
                const slotStored = slotsData[slotKey] ?? null;
                const slotTitle = getSlotTitle(slotIdx, slotStored);
                const depth =
                  (slotIdx - activeProjectIdx + activeCategory.slotCount) %
                  activeCategory.slotCount;
                const isFront = depth === 0;
                const pose = getDepthPose(depth);

                const activeX = isFront && dragState.active ? dragState.x : pose.x;
                const activeY = isFront && dragState.active ? dragState.y : pose.y;
                const activeRotate = isFront && dragState.active ? dragState.rotate : pose.rotate;
                const activeScale = isFront && dragState.active ? 1.02 : pose.scale;

                return (
                  <motion.div
                    key={slotKey}
                    initial={false}
                    animate={{
                      x: activeX,
                      y: activeY,
                      rotate: activeRotate,
                      scale: activeScale,
                      opacity: pose.opacity,
                    }}
                    transition={
                      isFront && dragState.active
                        ? { type: 'tween', duration: 0.04 }
                        : {
                            type: 'spring',
                            stiffness: 290,
                            damping: 26,
                            mass: 0.85,
                          }
                    }
                    style={{
                      zIndex: pose.zIndex,
                    }}
                    className={`absolute inset-0 ${isFront ? 'pointer-events-auto' : 'pointer-events-none'}`}
                  >
                    {isFront ? (
                      <div
                        ref={cardRef}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          if (!didDragRef.current) {
                            setDetailOpen(true);
                          }
                        }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        onPointerDown={handleCardPointerDown}
                        onPointerMove={handleCardPointerMove}
                        onPointerUp={(e) => finishCardDrag(e, false)}
                        onPointerCancel={(e) => finishCardDrag(e, true)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setDetailOpen(true);
                          } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                            e.preventDefault();
                            handleNextProject();
                          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                            e.preventDefault();
                            handlePrevProject();
                          }
                        }}
                        aria-label={`${slotTitle} — swipe up or down, drag, or press enter for details`}
                        className={`group relative h-full w-full overflow-hidden rounded-2xl border bg-[#181818] select-none transition-[border-color,box-shadow] duration-200 ${
                          dragState.active
                            ? 'cursor-grabbing border-[#E87524] shadow-[0_28px_52px_-14px_rgba(0,0,0,0.85)]'
                            : tilt.active
                            ? 'cursor-grab border-[#E87524] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)]'
                            : 'cursor-grab border-white/15 shadow-xl'
                        }`}
                        style={{
                          touchAction: 'none',
                          transform:
                            tilt.active && !dragState.active
                              ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(1.02) translateY(-4px)`
                              : 'rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)',
                          transition: dragState.active
                            ? 'none'
                            : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        {renderCardFace(slotKey, slotTitle, slotStored, true)}
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`h-full w-full overflow-hidden rounded-2xl border shadow-lg transition-colors duration-200 ${
                          depth === 1
                            ? 'border-[#E87524]/45 bg-[#303030]'
                            : 'border-white/15 bg-[#181818]'
                        }`}
                      >
                        {renderCardFace(slotKey, slotTitle, slotStored, false)}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Released Card Release-and-Drop Overlay Layer */}
              <AnimatePresence>
                {releasedCards.map((card) => (
                  <motion.div
                    key={card.seq}
                    aria-hidden="true"
                    initial={{
                      x: card.startX,
                      y: card.startY,
                      rotate: card.startRotate,
                      scale: 1.02,
                      opacity: 1,
                    }}
                    animate={
                      card.dir === 'next'
                        ? {
                            x: card.startX + 24,
                            y: 165,
                            rotate: 7.5,
                            scale: 0.9,
                            opacity: 0,
                          }
                        : {
                            x: card.startX - 24,
                            y: 150,
                            rotate: -7.5,
                            scale: 0.9,
                            opacity: 0,
                          }
                    }
                    transition={{
                      duration: 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ zIndex: 40 }}
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-[#E87524]/60 bg-[#181818] shadow-2xl"
                  >
                    {renderCardFace(card.slotKey, card.title, card.stored, false)}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </ScrollReveal>

          {/* 4. Project Counter & Circular Prev / Next Navigation Below Stack */}
          <ScrollReveal direction="up" delayMs={70} distancePx={18}>
            <p className="mt-8 text-center font-sans text-[11px] tracking-wide text-[#BDBDBD]">
              Swipe upward or downward, drag card, or use arrows to browse
            </p>

            <div className="mt-3 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => handlePrevProject()}
                aria-label="Previous project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E87524]/70 bg-[#181818] text-[#F39A55] transition-all duration-150 hover:border-[#E87524] hover:bg-[#E87524] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <TouchText
                as="span"
                direction="down"
                variant="highlight"
                className="font-sans text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#F5F5F5] tabular-nums"
              >
                PROJECT {activeProjectIdx + 1} / {activeCategory.slotCount}
              </TouchText>

              <button
                type="button"
                onClick={() => handleNextProject()}
                aria-label="Next project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E87524]/70 bg-[#181818] text-[#F39A55] transition-all duration-150 hover:border-[#E87524] hover:bg-[#E87524] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setDetailOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-[#181818] px-4 font-sans text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:bg-[#E87524] hover:text-white cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Open Details</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Larger Project Detail Modal */}
      {detailOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181818]/90 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setDetailOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#242424] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <p className="font-sans text-xs font-medium text-[#F39A55]">
                  {activeCategory.name} <span aria-hidden="true">·</span> Project{' '}
                  {activeProjectIdx + 1} / {activeCategory.slotCount}
                </p>
                <TouchText
                  as="h3"
                  direction="up"
                  variant="title"
                  className="truncate font-serif text-lg sm:text-xl font-semibold text-[#F5F5F5]"
                >
                  {currentTitle}
                </TouchText>
              </div>

              <button
                type="button"
                onClick={() => setDetailOpen(false)}
                aria-label="Close project detail"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#303030] text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-center overflow-y-auto bg-[#181818] p-5 sm:p-8">
              {currentStored?.dataUrl ? (
                <div
                  className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-[#242424]"
                  style={{
                    aspectRatio: `${currentStored.width} / ${currentStored.height}`,
                  }}
                >
                  <img
                    src={currentStored.dataUrl}
                    alt={currentTitle}
                    referrerPolicy="no-referrer"
                    className="block h-full w-full max-h-[58vh] object-contain"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full max-w-xl flex-col items-center justify-center rounded-xl border border-white/15 bg-[#242424] p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E87524]/40 bg-[#303030] text-[#F39A55]">
                    <Frame className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-serif text-lg font-semibold text-[#F5F5F5]">
                    {activeCategory.name}
                  </p>
                  <p className="mt-1.5 max-w-sm font-sans text-xs sm:text-sm text-[#BDBDBD]">
                    Portfolio showcase slot ({activeCategory.ratio} aspect ratio).
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-white/10 px-5 py-4">
              <button
                type="button"
                onClick={() => {
                  setDetailOpen(false);
                  onRequestSimilar(activeCategory.name, currentTitle);
                }}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#E87524] px-4 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
              >
                Inquire Similar Project
              </button>
              <button
                type="button"
                onClick={() => setDetailOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-white/20 bg-[#303030] px-4 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] cursor-pointer"
              >
                Back to My Work
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
