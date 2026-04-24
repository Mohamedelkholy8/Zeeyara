import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "../../text.json";

// ─── Category keys — must match keys in text.json menu ────
const CATEGORY_KEYS = [
  "breakfast",
  "coldAppetizers",
  "hotAppetizers",
  "soups",
  "ziyaraSpecialties",
  "tajin",
  "desserts",
  "coldBeverages",
  "hotBeverages",
  "water",
];

// ─────────────────────────────────────────────────────────────
//  MENU ITEM
// ─────────────────────────────────────────────────────────────
function MenuItem({ item, itemOther, lang }) {
  const isAr = lang === "ar";
  const name = item.name;
  const nameOther = itemOther?.name || "";
  const description = item.description;
  const price = item.price;
  const img = item.img && item.img !== "/" ? item.img : null;
  const page = item.page;

  return (
    <div
      className="group flex gap-3 sm:gap-4 py-4 sm:py-5 border-b last:border-b-0"
      style={{ borderColor: "rgba(184,150,90,0.2)" }}
    >
      {/* Text block */}
      <div className={`flex-1 min-w-0 ${isAr ? "text-right" : "text-left"}`}>
        {/* Star badge */}
        {page && (
          <span
            className="inline-block text-[9px] sm:text-[10px] font-medium px-2 py-0.5 rounded-sm mb-1 tracking-wider uppercase"
            style={{
              background: "rgba(200,85,61,0.12)",
              color: "#9E3A24",
              fontFamily: isAr ? "'Cairo', sans-serif" : "'Cormorant Garamond', serif",
            }}
          >
            {isAr ? "★ مميز" : "★ Special"}
          </span>
        )}

        {/* Name row — name + price on same line */}
        <div className={`flex items-start justify-between gap-2 ${isAr ? "flex-row-reverse" : ""}`}>
          <div className="min-w-0">
            <h3
              className="text-sm sm:text-[15px] font-semibold leading-tight truncate"
              style={{
                color: "#1A1208",
                fontFamily: isAr ? "'Cairo', sans-serif" : "'Cormorant Garamond', serif",
                fontWeight: isAr ? 700 : 600,
              }}
            >
              {name}
            </h3>
            {/* Secondary language name */}
            {nameOther && (
              <p
                className="text-[10px] sm:text-[11px] mt-0.5"
                style={{
                  color: "#C8553D",
                  fontFamily: isAr ? "'Cormorant Garamond', serif" : "'Cairo', sans-serif",
                  fontStyle: isAr ? "italic" : "normal",
                  fontWeight: isAr ? 300 : 400,
                }}
              >
                {nameOther}
              </p>
            )}
          </div>

          {/* Price */}
          <span
            className="shrink-0 text-xs sm:text-sm font-bold mt-0.5"
            style={{ color: "#C8553D", fontFamily: "'Cairo', sans-serif" }}
          >
            {price} <span className="text-[9px] opacity-70">{isAr ? "جنيه" : "EGP"}</span>
          </span>
        </div>

        {/* Description */}
        {description && (
          <p
            className="text-[10px] sm:text-[11px] leading-relaxed mt-1.5 line-clamp-2"
            style={{
              color: "#7a6040",
              fontFamily: isAr ? "'Cairo', sans-serif" : "'Cormorant Garamond', serif",
              fontStyle: isAr ? "normal" : "italic",
              fontWeight: isAr ? 300 : 400,
            }}
          >
            {description}
          </p>
        )}
      </div>

      {/* Image */}
      {img ? (
        <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden self-center">
          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        /* Placeholder when no image — decorative Arabic letter */
        <div
          className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded flex items-center justify-center self-center overflow-hidden"
          style={{ background: "rgba(196,168,130,0.18)" }}
        >
          <span
            className="text-2xl sm:text-3xl select-none"
            style={{ color: "rgba(158,58,36,0.18)", fontFamily: "'Cairo', sans-serif", fontWeight: 900 }}
          >
            ز
          </span>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  CATEGORY TAB BUTTON
// ─────────────────────────────────────────────────────────────
function TabButton({ label, active, onClick, lang }) {
  return (
    <button
      onClick={onClick}
      className="shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs transition-all duration-300 whitespace-nowrap"
      style={{
        fontFamily: lang === "ar" ? "'Cairo', sans-serif" : "'Cormorant Garamond', serif",
        fontStyle: lang === "ar" ? "normal" : "italic",
        letterSpacing: lang === "ar" ? "0.04em" : "0.1em",
        background: active ? "#C8553D" : "transparent",
        color: active ? "#F5F0E8" : "#5a3e20",
        border: active ? "1px solid #C8553D" : "1px solid rgba(158,58,36,0.3)",
        fontWeight: lang === "ar" ? (active ? 700 : 400) : (active ? 600 : 400),
      }}
    >
      {label}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
//  MAIN MENU SECTION
// ─────────────────────────────────────────────────────────────
export default function ZiyaraMenu({ words, lang }) {
  const [activeCategory, setActiveCategory] = useState("breakfast");
  const gridRef    = useRef(null);
  const tabsRef    = useRef(null);
  const sectionRef = useRef(null);

  const isAr = lang === "ar";
  const otherLang = isAr ? "en" : "ar";

  // Get menu data for the current and other language
  const menuData = words?.menu || {};
  const menuDataOther = data[otherLang]?.menu || {};

  // Current category data
  const currentCategoryData = menuData[activeCategory];
  const currentCategoryDataOther = menuDataOther[activeCategory];
  const currentItems = currentCategoryData?.items || [];
  const currentItemsOther = currentCategoryDataOther?.items || [];
  const currentCategoryName = currentCategoryData?.name || "";

  // Animate items in when category changes
  const animateIn = () => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll(".menu-item-wrap");
    gsap.fromTo(
      items,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power3.out" }
    );
  };

  // On scroll into view — trigger the entrance animation
  useEffect(() => {
    if (!sectionRef.current || !gridRef.current) return;

    // Start with everything hidden
    gsap.set(gridRef.current, { opacity: 0, y: 18 });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(gridRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
          onComplete: animateIn,
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  // Re-animate when category changes
  useEffect(() => {
    animateIn();
  }, [activeCategory]);

  const handleCategoryChange = (key) => {
    if (key === activeCategory) return;
    // Fade out → switch → fade in
    if (gridRef.current) {
      gsap.to(gridRef.current, {
        opacity: 0, y: 10, duration: 0.2, ease: "power2.in",
        onComplete: () => {
          setActiveCategory(key);
          gsap.to(gridRef.current, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" });
        },
      });
    } else {
      setActiveCategory(key);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16"
      style={{ background: "#EDE5D0", position: "relative", overflow: "hidden" }}
    >

      <div className="relative max-w-7xl mx-auto">

        {/* ── Section Header ── */}
        <div className="text-center mb-8 sm:mb-10">
          {/* Ornament */}
          <p className="text-xs tracking-[0.5em] mb-3" style={{ color: "rgba(158,58,36,0.5)" }}>
            — ✦ —
          </p>

          {/* Title row with rules */}
          <div className="flex items-center gap-3 sm:gap-5 justify-center mb-2">
            <div
              className="flex-1 max-w-[80px] sm:max-w-[140px] h-px"
              style={{ background: "linear-gradient(to right, transparent, #B8965A)" }}
            />
            <h2
              className="px-5 sm:px-7 py-2 sm:py-2.5 rounded-full text-base sm:text-lg font-bold"
              style={{
                background: "#C8553D",
                color: "#F5F0E8",
                fontFamily: "'Cairo', sans-serif",
                letterSpacing: "0.04em",
              }}
            >
              {words?.menu?.title || "The Menu"}
            </h2>
            <div
              className="flex-1 max-w-[80px] sm:max-w-[140px] h-px"
              style={{ background: "linear-gradient(to left, transparent, #B8965A)" }}
            />
          </div>

          <p
            className="text-xs sm:text-sm mt-2"
            style={{
              color: "#9a8060",
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              letterSpacing: "0.15em",
            }}
          >
            {words?.menu?.description || "Dishes prepared with love & history"}
          </p>
        </div>

        {/* ── Category Tabs ── */}
        <div className="relative mb-6 sm:mb-8">
          {/* Scroll fade edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-6 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, #EDE5D0, transparent)" }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-6 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, #EDE5D0, transparent)" }}
          />

          <div
            ref={tabsRef}
            className="flex gap-2 overflow-x-auto pb-2 px-4 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {CATEGORY_KEYS.map((key) => {
              const catData = menuData[key];
              if (!catData) return null;
              return (
                <TabButton
                  key={key}
                  label={catData.name}
                  active={activeCategory === key}
                  onClick={() => handleCategoryChange(key)}
                  lang={lang}
                />
              );
            })}
          </div>
        </div>

        {/* ── Active Category Title ── */}
        <div
          className={`flex items-center gap-3 mb-4 sm:mb-6 ${isAr ? "flex-row-reverse" : ""}`}
        >
          <div
            className="h-px flex-1"
            style={{ background: "linear-gradient(to right, rgba(184,150,90,0.4), transparent)" }}
          />
          <h3
            className="text-xs sm:text-sm tracking-widest uppercase shrink-0"
            style={{
              color: "#9E3A24",
              fontFamily: isAr ? "'Cairo', sans-serif" : "'Cormorant Garamond', serif",
              fontStyle: isAr ? "normal" : "italic",
              letterSpacing: isAr ? "0.05em" : "0.2em",
            }}
          >
            {currentCategoryName}
          </h3>
          <div
            className="h-px flex-1"
            style={{ background: "linear-gradient(to left, rgba(184,150,90,0.4), transparent)" }}
          />
        </div>

        {/* ── Items Grid ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-14"
        >
          {currentItems.map((item, index) => (
            <div key={index} className="menu-item-wrap">
              <MenuItem
                item={item}
                itemOther={currentItemsOther[index]}
                lang={lang}
              />
            </div>
          ))}
        </div>

        {/* ── Footer note ── */}
        <p
          className="text-center mt-8 text-[10px] sm:text-[11px] tracking-wider"
          style={{
            color: "#9a8060",
            fontFamily: isAr ? "'Cairo', sans-serif" : "'Cormorant Garamond', serif",
            fontStyle: isAr ? "normal" : "italic",
          }}
        >
          {isAr
            ? "جميع الأسعار بالجنيه المصري وتخضع لرسوم الخدمة وجميع الضرائب المطبقة · يرجاء اخبار مقدم الطعام في حال وجود حساسية"
            : "All prices in Egyptian Pounds, subject to service charge & applicable taxes · Please inform your server of any allergies"}
        </p>

      </div>
    </section>
  );
}