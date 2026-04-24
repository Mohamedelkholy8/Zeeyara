import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// ─── Ticker items — edit freely ───────────────────────
const ITEMS = [
  { ar: "الأهرامات",               en: "The Pyramids"                     },
  { ar: "مطبخ مصري أصيل",          en: "Authentic Egyptian Cuisine"        },
  { ar: "شارع المعز",              en: "El Moez Street"                   },
  { ar: "منذ القاهرة القديمة",      en: "Since Ancient Cairo"              },
  { ar: "طعم يعبر الزمن",          en: "A Taste Through Time"             },
  { ar: "إطلالة لا تُنسى",         en: "An Unforgettable View"            },
  { ar: "نكهات الأجداد",           en: "Flavours of the Ancestors"        },
  { ar: "القاهرة التاريخية",        en: "Historic Cairo"                   },
  { ar: "وصفات تُروى جيلاً بعد جيل", en: "Recipes Passed Through Generations" },
  { ar: "مائدة بين المآذن",         en: "A Table Among the Minarets"      },
  { ar: "روح مصر في كل لقمة",      en: "The Soul of Egypt in Every Bite" },
  { ar: "حضارة وضيافة",            en: "Civilisation & Hospitality"       },
  { ar: "زيارة تستحق",             en: "A Visit Worth Making"             },
  { ar: "بين الأهرامات والمعز",     en: "Between the Pyramids & El Moez"  },
  { ar: "عشاء تحت النجوم",         en: "Dinner Under the Stars"           },
];

// ─── Single row of items ──────────────────────────────
function TickerRow() {
  return (
    <div className="flex items-center shrink-0 py-3">
      {ITEMS.map((item, i) => (
        <span key={i} className="flex items-center">
          {/* Arabic word */}
          <span
            className="px-5 text-[0.78rem] tracking-[0.06em] font-light whitespace-nowrap"
            style={{
              fontFamily: "'Cairo', sans-serif",
              color: "#C4A882",
            }}
          >
            {item.ar}
          </span>

          {/* Diamond separator */}
          <span
            className="text-[0.55rem] opacity-80 shrink-0 px-1"
            style={{ color: "#C8553D" }}
          >
            ❖
          </span>

          {/* English word */}
          <span
            className="px-5 text-[0.7rem] tracking-[0.18em] uppercase italic whitespace-nowrap opacity-75"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F5F0E8",
              fontWeight: 300,
            }}
          >
            {item.en}
          </span>

          {/* Dot separator (between pairs) */}
          {i < ITEMS.length - 1 && (
            <span
              className="text-[0.55rem] opacity-60 shrink-0 px-1"
              style={{ color: "#C8553D" }}
            >
              ·
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

// ─── Main Ticker Component ────────────────────────────
export default function ZiyaraTicker() {
  const stripRef = useRef(null);
  const trackRef = useRef(null);
  const animRef  = useRef(null);

  useEffect(() => {
    const track  = trackRef.current;
    const strip  = stripRef.current;
    if (!track || !strip) return;

    let rafId;
    // Defer measurement to after the browser has painted
    rafId = requestAnimationFrame(() => {
      const firstRow = track.querySelector("div");
      if (!firstRow) return;
      const singleW = firstRow.offsetWidth;
      if (singleW === 0) return;

      animRef.current = gsap.to(track, {
        x       : -singleW,
        duration: 80,
        ease    : "none",
        repeat  : -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % singleW),
        },
      });

      // Slide up entrance like the other hero elements
      gsap.from(strip, {
        opacity : 0,
        y       : 50,
        duration: 1,
        delay   : 5,
        ease    : "power3.out",
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      animRef.current?.kill();
    };
  }, []);

  // Slow down on hover
  const handleMouseEnter = () => {
    if (animRef.current) {
      gsap.to(animRef.current, { timeScale: 0.12, duration: 0.6, ease: "power2.out" });
    }
  };

  const handleMouseLeave = () => {
    if (animRef.current) {
      gsap.to(animRef.current, { timeScale: 1, duration: 0.6, ease: "power2.inOut" });
    }
  };

  return (
    <>
      {/* Google Fonts — add to your index.html if not already there */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Cairo:wght@300;400&display=swap"
        rel="stylesheet"
      />

      {/*
        ── Outer strip ──────────────────────────────────────
        Position hints for your hero:
          absolute bottom-0 left-0 right-0   → pinned to hero bottom
          relative w-full                    → inline in flow
      */}
      <div
        ref={stripRef}
        className="relative w-full h-full overflow-hidden flex items-center"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Left fade edge — matches #473627 (bg-secondary) */}
        <div
          className="absolute top-0 bottom-0 left-0 z-10 w-24 pointer-events-none"
          style={{ background: "linear-gradient(to right, #473627, transparent)" }}
        />

        {/* Right fade edge — matches #473627 (bg-secondary) */}
        <div
          className="absolute top-0 bottom-0 right-0 z-10 w-24 pointer-events-none"
          style={{ background: "linear-gradient(to left, #473627, transparent)" }}
        />

        {/* Moving track — contains 2 identical copies for seamless loop */}
        <div
          ref={trackRef}
          className="flex"
          style={{ width: "max-content", willChange: "transform" }}
        >
          <TickerRow />           {/* Copy 1 — visible */}
          <TickerRow />           {/* Copy 2 — seamless duplicate */}
        </div>
      </div>
    </>
  );
}
