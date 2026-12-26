// @ts-nocheck
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  TrendingUp,
  Activity,
  Clock,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Grid,
  GitCommit,
  Megaphone,
  Layers,
  MapPin,
  Flame,
  Radio,
  Compass,
  CheckCircle2,
} from "lucide-react";
import styles from "./DiabetesReality.module.css";
import { useLanguage } from "../../context/LanguageContext";

type ViewStyle = "map" | "bento" | "timeline" | "banner" | "all";

export default function DiabetesReality() {
  const { t, language } = useLanguage();
  const data = t.diabetesReality;
  const mapData = data.mapData;

  const [activeStyle, setActiveStyle] = useState<ViewStyle>("map");
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>("chennai");

  const handleCtaClick = () => {
    const el = document.getElementById("masterclass");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const selectedHotspot =
    mapData.hotspots.find((h) => h.id === selectedHotspotId) || mapData.hotspots[0];

  const getHighlightClass = (color: string) => {
    switch (color) {
      case "coral":
        return styles.valueCoral;
      case "amber":
        return styles.valueAmber;
      case "cyan":
        return styles.valueCyan;
      default:
        return styles.valueCoral;
    }
  };

  const getGlowBarClass = (color: string) => {
    switch (color) {
      case "coral":
        return styles.glowCoral;
      case "amber":
        return styles.glowAmber;
      case "cyan":
        return styles.glowCyan;
      default:
        return styles.glowCoral;
    }
  };

  const getBadgeClass = (color: string) => {
    switch (color) {
      case "coral":
        return styles.badgeCoral;
      case "amber":
        return styles.badgeAmber;
      case "cyan":
        return styles.badgeCyan;
      default:
        return styles.badgeCoral;
    }
  };

  const getStepStatusClass = (status: string) => {
    switch (status) {
      case "warning":
        return styles.statusWarning;
      case "danger":
        return styles.statusDanger;
      case "critical":
        return styles.statusCritical;
      case "solution":
        return styles.statusSolution;
      default:
        return styles.statusWarning;
    }
  };

  // ─────────────────────────────────────────────────────────────
  // RENDER FLAGSHIP: FULL-SIZED INDIA MAP RADAR
  // ─────────────────────────────────────────────────────────────
  const renderMapRadar = () => (
    <motion.div
      className={styles.mapRadarSection}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
    >
      {/* Top Telemetry Header Bar */}
      <div className={styles.mapHeaderBar}>
        <div className={styles.mapLiveTag}>
          <Radio size={14} className={styles.pinCore} />
          <span>{mapData.liveAlertTag}</span>
        </div>

        <div className={styles.mapLegendPills}>
          <div className={styles.legendPill}>
            <span className={`${styles.legendDot} ${styles.dotCoral}`} />
            <span>{mapData.legend.criticalZone}</span>
          </div>
          <div className={styles.legendPill}>
            <span className={`${styles.legendDot} ${styles.dotAmber}`} />
            <span>{mapData.legend.prediabetesZone}</span>
          </div>
          <div className={styles.legendPill}>
            <span className={`${styles.legendDot} ${styles.dotCyan}`} />
            <span>{mapData.legend.metroPeak}</span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className={styles.mapDashboardGrid}>
        {/* LEFT: INTERACTIVE INDIA SVG MAP */}
        <div className={styles.mapStage}>
          <div className={styles.svgMapContainer}>
            <svg
              className={styles.indiaSvg}
              viewBox="0 0 600 680"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Radial Glow Filters */}
                <radialGradient id="indiaMapGrad" cx="50%" cy="50%" r="65%">
                  <stop offset="0%" stopColor="#26215C" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#281033" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#15061F" stopOpacity="0.95" />
                </radialGradient>

                <linearGradient id="mapStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7B72CF" />
                  <stop offset="50%" stopColor="#E11D48" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>

                {/* Radar Sweep Gradient */}
                <radialGradient id="radarSweep" cx="300" cy="340" r="280" gradientUnits="userSpaceOnUse">
                  <stop offset="70%" stopColor="#7B72CF" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#3E3489" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background Concentric Radar Range Rings */}
              <circle cx="300" cy="340" r="120" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" fill="none" />
              <circle cx="300" cy="340" r="200" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" fill="none" />
              <circle cx="300" cy="340" r="270" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" fill="none" />

              {/* Animated Radar Scanning Line */}
              <g className={styles.radarScanLine}>
                <line x1="300" y1="340" x2="300" y2="70" stroke="rgba(165, 105, 189, 0.4)" strokeWidth="1.5" />
                <path d="M 300 340 L 300 70 A 270 270 0 0 1 450 140 Z" fill="url(#radarSweep)" />
              </g>

              {/* Stylized Accurate India Contour Path */}
              <path
                d="M 280 48 
                   C 298 38, 316 48, 328 68 
                   C 338 88, 342 112, 330 132 
                   C 342 144, 356 148, 368 164 
                   C 358 178, 346 190, 356 204 
                   C 388 214, 428 224, 448 234 
                   C 464 228, 478 202, 498 202 
                   C 518 198, 538 208, 552 224 
                   C 568 240, 572 264, 560 284 
                   C 550 300, 530 310, 514 304 
                   C 498 298, 484 310, 474 320 
                   C 462 334, 452 344, 446 354 
                   C 432 384, 402 414, 378 444 
                   C 358 474, 338 508, 318 544 
                   C 298 570, 278 604, 258 648 
                   C 250 660, 242 662, 236 652 
                   C 226 638, 216 604, 206 564 
                   C 192 524, 182 478, 176 438 
                   C 162 414, 138 394, 118 384 
                   C 98 378, 92 358, 112 348 
                   C 132 338, 142 334, 132 314 
                   C 112 298, 108 284, 128 274 
                   C 148 264, 178 244, 198 224 
                   C 218 204, 228 174, 244 144 
                   C 258 114, 268 78, 280 48 Z"
                fill="url(#indiaMapGrad)"
                stroke="url(#mapStrokeGrad)"
                strokeWidth="2.5"
                filter="drop-shadow(0 0 15px rgba(108, 52, 131, 0.4))"
              />

              {/* Telemetry Connecting Lines */}
              <line x1="260" y1="220" x2="290" y2="380" stroke="rgba(245, 158, 11, 0.3)" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="275" y1="550" x2="290" y2="380" stroke="rgba(244, 63, 94, 0.3)" strokeDasharray="3 3" strokeWidth="1" />

              {/* HOTSPOT 1: DELHI (x: 260, y: 220) */}
              <g
                className={styles.hotspotGroup}
                onClick={() => setSelectedHotspotId("delhi")}
              >
                <circle cx="260" cy="220" r="16" className={styles.sonarRing} stroke="#F59E0B" fill="none" />
                <circle cx="260" cy="220" r="28" className={styles.sonarRing2} stroke="#F59E0B" fill="none" />
                <circle
                  cx="260"
                  cy="220"
                  r={selectedHotspotId === "delhi" ? "9" : "7"}
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className={styles.pinCore}
                />
                <rect x="272" y="208" width="92" height="24" rx="12" fill="rgba(30, 10, 42, 0.85)" stroke="#F59E0B" strokeWidth="1" />
                <text x="282" y="224" fill="#FFFFFF" fontSize="10.5" fontWeight="700">Delhi • 22.8%</text>
              </g>

              {/* HOTSPOT 2: CHENNAI (x: 275, y: 550) */}
              <g
                className={styles.hotspotGroup}
                onClick={() => setSelectedHotspotId("chennai")}
              >
                <circle cx="275" cy="550" r="16" className={styles.sonarRing} stroke="#F43F5E" fill="none" />
                <circle cx="275" cy="550" r="28" className={styles.sonarRing2} stroke="#F43F5E" fill="none" />
                <circle
                  cx="275"
                  cy="550"
                  r={selectedHotspotId === "chennai" ? "9" : "7"}
                  fill="#F43F5E"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className={styles.pinCore}
                />
                <rect x="288" y="538" width="108" height="24" rx="12" fill="rgba(30, 10, 42, 0.85)" stroke="#F43F5E" strokeWidth="1" />
                <text x="298" y="554" fill="#FFFFFF" fontSize="10.5" fontWeight="700">Chennai • 24.1%</text>
              </g>

              {/* HOTSPOT 3: PAN-INDIA EPICENTER (x: 290, y: 380) */}
              <g
                className={styles.hotspotGroup}
                onClick={() => setSelectedHotspotId("national")}
              >
                <circle cx="290" cy="380" r="20" className={styles.sonarRing} stroke="#06B6D4" fill="none" />
                <circle cx="290" cy="380" r="32" className={styles.sonarRing2} stroke="#06B6D4" fill="none" />
                <circle
                  cx="290"
                  cy="380"
                  r={selectedHotspotId === "national" ? "9" : "7"}
                  fill="#06B6D4"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className={styles.pinCore}
                />
                <rect x="180" y="368" width="98" height="24" rx="12" fill="rgba(30, 10, 42, 0.85)" stroke="#06B6D4" strokeWidth="1" />
                <text x="190" y="384" fill="#FFFFFF" fontSize="10.5" fontWeight="700">India • 101M+</text>
              </g>
            </svg>
          </div>

          {/* Quick Hotspot Filter Chips */}
          <div className={styles.mapCitySelector}>
            {mapData.hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                className={`${styles.cityChip} ${selectedHotspotId === spot.id ? styles.cityChipActive : ""}`}
                onClick={() => setSelectedHotspotId(spot.id)}
              >
                <MapPin size={13} />
                <span>{spot.city}</span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: LIVE TELEMETRY COCKPIT */}
        <div className={styles.cockpitPanel}>
          {/* Active Selected Region Spotlight */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedHotspot.id}
              className={styles.selectedCityCard}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className={styles.selectedCityHeader}>
                <div className={styles.selectedCityTitle}>
                  <MapPin size={18} color="#F43F5E" />
                  <span>{selectedHotspot.city}</span>
                </div>
                <span className={`${styles.cardBadge} ${getBadgeClass(selectedHotspot.color)}`}>
                  {selectedHotspot.badge}
                </span>
              </div>
              <div className={`${styles.selectedCityRate} ${getHighlightClass(selectedHotspot.color)}`}>
                {selectedHotspot.rate}
              </div>
              <p className={styles.selectedCityDesc}>{selectedHotspot.desc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Dual Big Metrics Grid */}
          <div className={styles.dualMetricsGrid}>
            <div className={styles.metricBox}>
              <div>
                <div className={`${styles.metricVal} ${styles.valueCoral}`}>
                  {mapData.metrics.diagnosedVal}
                </div>
                <div className={styles.metricLabel}>{mapData.metrics.diagnosedLabel}</div>
              </div>
              <div className={styles.metricSub}>{mapData.metrics.diagnosedSub}</div>
            </div>

            <div className={styles.metricBox}>
              <div>
                <div className={`${styles.metricVal} ${styles.valueAmber}`}>
                  {mapData.metrics.prediabetesVal}
                </div>
                <div className={styles.metricLabel}>{mapData.metrics.prediabetesLabel}</div>
              </div>
              <div className={styles.metricSub}>{mapData.metrics.prediabetesSub}</div>
            </div>
          </div>

          {/* 5-Year Progression Gauge */}
          <div className={styles.progressGaugeCard}>
            <div className={styles.gaugeTop}>
              <span>⏳ 5-Year Progression Danger</span>
              <span>High Risk Zone</span>
            </div>
            <div className={styles.gaugeBarTrack}>
              <div className={styles.gaugeBarFill} />
            </div>
            <p className={styles.gaugeNote}>
              {language === "ta"
                ? "உடனடி வாழ்க்கை முறை மாற்றம் இல்லையெனில், 13.6 கோடி ப்ரீ-டயாபடீஸ் நபர்கள் 5 ஆண்டுகளில் தீவிர சர்க்கரை நோய்க்கு ஆளாவர்."
                : "Without clinical lifestyle correction, millions of prediabetes cases turn into full irreversible Type 2 diabetes within 5 years."}
            </p>
          </div>

          {/* Reversal Opportunity & CTA */}
          <div className={styles.reversalActionCard}>
            <div className={styles.reversalTop}>
              <ShieldCheck size={18} />
              <span>{mapData.reversalCard.badge}</span>
            </div>
            <p className={styles.reversalDesc}>{mapData.reversalCard.desc}</p>
            <button className={styles.reversalBtn} onClick={handleCtaClick}>
              <span>{mapData.reversalCard.ctaText}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  // ─────────────────────────────────────────────────────────────
  // RENDER OPTION 1: MODERN BENTO STAT GRID
  // ─────────────────────────────────────────────────────────────
  const renderBentoGrid = () => (
    <div className={styles.bentoContainer}>
      <div className={styles.statsGrid}>
        {data.stats.map((stat, idx) => (
          <motion.div
            key={stat.id}
            className={styles.statCard}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className={`${styles.cardGlowBar} ${getGlowBarClass(stat.highlightColor)}`} />
            <div>
              <div className={styles.cardHeader}>
                {stat.badge && (
                  <span className={`${styles.cardBadge} ${getBadgeClass(stat.highlightColor)}`}>
                    {stat.badge}
                  </span>
                )}
                <div className={styles.cardIconCircle}>
                  {idx === 0 && <AlertTriangle size={18} />}
                  {idx === 1 && <Activity size={18} />}
                  {idx === 2 && <MapPin size={18} />}
                </div>
              </div>

              <div className={`${styles.statValue} ${getHighlightClass(stat.highlightColor)}`}>
                {stat.value}
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
            <p className={styles.statSubtext}>{stat.subtext}</p>
          </motion.div>
        ))}
      </div>

      {/* 5-Year Window Reassurance Callout */}
      <motion.div
        className={styles.calloutCard}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div>
          <div className={styles.calloutBadge}>
            <Clock size={14} />
            <span>{data.callout.badge}</span>
          </div>
          <h3 className={styles.calloutTitle}>{data.callout.title}</h3>
          <p className={styles.calloutDesc}>{data.callout.description}</p>
        </div>

        <div className={styles.calloutRight}>
          <div className={styles.solutionBox}>
            <Sparkles size={20} className={styles.solutionIcon} />
            <div className={styles.solutionText}>{data.callout.solutionNote}</div>
          </div>
          <button className={styles.actionBtn} onClick={handleCtaClick}>
            <span>{data.callout.ctaText}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────
  // RENDER OPTION 2: PROGRESSION FLOW TIMELINE
  // ─────────────────────────────────────────────────────────────
  const renderTimeline = () => (
    <motion.div
      className={styles.timelineContainer}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.timelineHeader}>
        <h3 className={styles.timelineHeading}>{data.timeline.heading}</h3>
        <p className={styles.timelineSubheading}>{data.timeline.subheading}</p>
      </div>

      <div className={styles.stepsGrid}>
        {data.timeline.steps.map((step, idx) => {
          const isSolution = step.status === "solution";
          return (
            <motion.div
              key={idx}
              className={`${styles.stepCard} ${isSolution ? styles.stepSolution : ""}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <div>
                <div className={styles.stepTopRow}>
                  <span className={styles.stepBadge}>{step.step}</span>
                  <span className={`${styles.stepPillStatus} ${getStepStatusClass(step.status)}`}>
                    {step.status}
                  </span>
                </div>
                <h4 className={styles.stepTitle}>{step.title}</h4>
                <div className={styles.stepStatHighlight}>{step.stat}</div>
              </div>
              <p className={styles.stepDesc}>{step.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );

  // ─────────────────────────────────────────────────────────────
  // RENDER OPTION 3: CRISIS ALERT BANNER
  // ─────────────────────────────────────────────────────────────
  const renderBanner = () => (
    <motion.div
      className={styles.bannerContainer}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.bannerTop}>
        <div className={styles.bannerAlertPill}>
          <Flame size={15} />
          <span>{data.banner.alertTag}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#FDA4AF", fontSize: "0.85rem", fontWeight: 700 }}>
          <MapPin size={14} />
          <span>Chennai • Delhi • Pan-India</span>
        </div>
      </div>

      <h3 className={styles.bannerHeadline}>{data.banner.headline}</h3>

      <div className={styles.bannerStatsGrid}>
        <div className={styles.bannerStatItem}>
          <div className={styles.bannerStatIcon}>
            <AlertTriangle size={20} />
          </div>
          <div className={styles.bannerStatText}>{data.banner.bullet1}</div>
        </div>

        <div className={styles.bannerStatItem}>
          <div className={styles.bannerStatIcon}>
            <Clock size={20} />
          </div>
          <div className={styles.bannerStatText}>{data.banner.bullet2}</div>
        </div>

        <div className={styles.bannerStatItem}>
          <div className={styles.bannerStatIcon}>
            <TrendingUp size={20} />
          </div>
          <div className={styles.bannerStatText}>{data.banner.bullet3}</div>
        </div>
      </div>

      <div className={styles.bannerFooter}>
        <div className={styles.bannerCtaNote}>
          <strong>Note: </strong>
          {data.banner.ctaNote}
        </div>
        <button className={styles.actionBtn} onClick={handleCtaClick}>
          <span>{data.callout.ctaText}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );

  return (
    <section className={styles.realitySection} id="diabetes-reality">
      <div className={styles.orbGlow1} />
      <div className={styles.orbGlow2} />

      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.badgePill}>
            <span className={styles.badgeDot} />
            <span>{data.badge}</span>
          </div>
          <h2 className={styles.mainTitle}>
            {data.title} <span className={styles.highlightGradient}>{data.titleHighlight}</span>
          </h2>
          <p className={styles.subtitle}>{data.subtitle}</p>
        </div>

        {/* Interactive Style Switcher Controls */}
        <div className={styles.switcherWrapper}>
          <button
            type="button"
            className={`${styles.switcherBtn} ${activeStyle === "map" ? styles.switcherBtnActive : ""}`}
            onClick={() => setActiveStyle("map")}
          >
            {activeStyle === "map" && <motion.div layoutId="activePill" className={styles.activePillBg} />}
            <Compass size={15} />
            <span>{data.styleSwitcherLabels.map}</span>
          </button>

          <button
            type="button"
            className={`${styles.switcherBtn} ${activeStyle === "bento" ? styles.switcherBtnActive : ""}`}
            onClick={() => setActiveStyle("bento")}
          >
            {activeStyle === "bento" && <motion.div layoutId="activePill" className={styles.activePillBg} />}
            <Grid size={15} />
            <span>{data.styleSwitcherLabels.bento}</span>
          </button>

          <button
            type="button"
            className={`${styles.switcherBtn} ${activeStyle === "timeline" ? styles.switcherBtnActive : ""}`}
            onClick={() => setActiveStyle("timeline")}
          >
            {activeStyle === "timeline" && <motion.div layoutId="activePill" className={styles.activePillBg} />}
            <GitCommit size={15} />
            <span>{data.styleSwitcherLabels.timeline}</span>
          </button>

          <button
            type="button"
            className={`${styles.switcherBtn} ${activeStyle === "banner" ? styles.switcherBtnActive : ""}`}
            onClick={() => setActiveStyle("banner")}
          >
            {activeStyle === "banner" && <motion.div layoutId="activePill" className={styles.activePillBg} />}
            <Megaphone size={15} />
            <span>{data.styleSwitcherLabels.banner}</span>
          </button>

          <button
            type="button"
            className={`${styles.switcherBtn} ${activeStyle === "all" ? styles.switcherBtnActive : ""}`}
            onClick={() => setActiveStyle("all")}
          >
            {activeStyle === "all" && <motion.div layoutId="activePill" className={styles.activePillBg} />}
            <Layers size={15} />
            <span>{data.styleSwitcherLabels.viewAll}</span>
          </button>
        </div>

        {/* View Switcher Content */}
        <AnimatePresence mode="wait">
          {activeStyle === "map" && (
            <motion.div key="map" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.35 }}>
              {renderMapRadar()}
            </motion.div>
          )}

          {activeStyle === "bento" && (
            <motion.div key="bento" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.35 }}>
              {renderBentoGrid()}
            </motion.div>
          )}

          {activeStyle === "timeline" && (
            <motion.div key="timeline" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.35 }}>
              {renderTimeline()}
            </motion.div>
          )}

          {activeStyle === "banner" && (
            <motion.div key="banner" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.35 }}>
              {renderBanner()}
            </motion.div>
          )}

          {activeStyle === "all" && (
            <motion.div key="all" className={styles.allOptionsStack} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.35 }}>
              {/* Flagship India Map Radar */}
              <div className={styles.optionBlock}>
                <div className={styles.optionTagHeader}>
                  <span className={styles.optionTagBadge}>Flagship Layout</span>
                  <span className={styles.optionTagTitle}>Interactive India Map Surveillance Radar</span>
                </div>
                {renderMapRadar()}
              </div>

              {/* Option 1 */}
              <div className={styles.optionBlock}>
                <div className={styles.optionTagHeader}>
                  <span className={styles.optionTagBadge}>Layout 1</span>
                  <span className={styles.optionTagTitle}>Modern Bento Stat Grid Layout</span>
                </div>
                {renderBentoGrid()}
              </div>

              {/* Option 2 */}
              <div className={styles.optionBlock}>
                <div className={styles.optionTagHeader}>
                  <span className={styles.optionTagBadge}>Layout 2</span>
                  <span className={styles.optionTagTitle}>Progression Timeline & Reversal Roadmap</span>
                </div>
                {renderTimeline()}
              </div>

              {/* Option 3 */}
              <div className={styles.optionBlock}>
                <div className={styles.optionTagHeader}>
                  <span className={styles.optionTagBadge}>Layout 3</span>
                  <span className={styles.optionTagTitle}>High-Impact Crisis & Urgency Banner</span>
                </div>
                {renderBanner()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
