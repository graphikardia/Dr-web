import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { HealthInsightSlider } from "@/components/HealthInsightSlider";
import { SITE, breadcrumbJsonLd } from "@/data/site";
import { INSIGHT_VIDEOS, OBESITY_CLINIC } from "@/data/obesityClinic";
import { useState, useRef } from "react";
import { Play, Instagram, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const categoryGradients: Record<string, string> = {
  obesity: "from-accent to-accent/70",
  diabetes: "from-blue-600 to-blue-400",
  respiratory: "from-teal-600 to-teal-400",
  lifestyle: "from-green-600 to-green-400",
  "health-tips": "from-orange-500 to-amber-400",
  media: "from-purple-600 to-purple-400",
  all: "from-primary to-primary/70",
};

interface Video {
  id: number;
  title: string;
  category: string;
  url: string;
  thumbnail: string;
  views: string;
}

const categories = [
  { id: "all", label: "All Videos" },
  { id: "obesity", label: "Obesity" },
  { id: "diabetes", label: "Diabetes" },
  { id: "respiratory", label: "Respiratory" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "health-tips", label: "Health Tips" },
  { id: "media", label: "Media Features" },
];

const videos: Video[] = [
  { id: 1, title: "Health Awareness Reel 1", category: "lifestyle", url: "https://www.instagram.com/reel/DcoC1dSMDCd/", thumbnail: "", views: "2.9K+" },
  { id: 2, title: "Health Awareness Reel 2", category: "health-tips", url: "https://www.instagram.com/reel/DclK4mboKPs/", thumbnail: "", views: "46K+" },
  { id: 3, title: "Health Awareness Reel 3", category: "diabetes", url: "https://www.instagram.com/reel/DcJJmw9J1TD/", thumbnail: "", views: "40K+" },
  { id: 4, title: "Health Awareness Reel 4", category: "lifestyle", url: "https://www.instagram.com/reel/DZZ0DFToL0O/", thumbnail: "", views: "21K+" },
  { id: 5, title: "Health Awareness Reel 5", category: "lifestyle", url: "https://www.instagram.com/reel/DZInGWgyoBS/", thumbnail: "", views: "35K+" },
  { id: 6, title: "Health Awareness Reel 6", category: "health-tips", url: "https://www.instagram.com/reel/DYxM1nbsjN1/", thumbnail: "", views: "1.1K+" },
  { id: 7, title: "Health Awareness Reel 7", category: "lifestyle", url: "https://www.instagram.com/reel/DYRb5Lhofvu/", thumbnail: "", views: "55K+" },
  { id: 8, title: "Health Awareness Reel 8", category: "diabetes", url: "https://www.instagram.com/reel/DXreAAxiLUK/", thumbnail: "", views: "7K+" },
  { id: 9, title: "Health Awareness Reel 9", category: "respiratory", url: "https://www.instagram.com/reel/DXOCpZ3jH2s/", thumbnail: "", views: "1.2K+" },
  { id: 10, title: "Health Awareness Reel 10", category: "health-tips", url: "https://www.instagram.com/reel/DXG1OTnCLv2/", thumbnail: "", views: "3.9K+" },
  { id: 11, title: "Health Awareness Reel 11", category: "lifestyle", url: "https://www.instagram.com/reel/DW3Ib_rEaaJ/", thumbnail: "", views: "3.6K+" },
  { id: 12, title: "Health Awareness Reel 12", category: "diabetes", url: "https://www.instagram.com/reel/DWzVtx7EuJP/", thumbnail: "", views: "3.5K+" },
  { id: 13, title: "Health Awareness Reel 13", category: "health-tips", url: "https://www.instagram.com/reel/DWlqguqCFo7/", thumbnail: "", views: "3K+" },
  { id: 14, title: "Health Awareness Reel 14", category: "lifestyle", url: "https://www.instagram.com/reel/DWQa8fVieG7/", thumbnail: "", views: "2.7K+" },
  { id: 15, title: "Health Awareness Reel 15", category: "respiratory", url: "https://www.instagram.com/reel/DWGdL_6CbAk/", thumbnail: "", views: "3.9K+" },
  { id: 16, title: "Health Awareness Reel 16", category: "health-tips", url: "https://www.instagram.com/reel/DWAtzsFEyqH/", thumbnail: "", views: "1.3K+" },
  { id: 17, title: "Health Awareness Reel 17", category: "lifestyle", url: "https://www.instagram.com/reel/DV0tZC4ieKr/", thumbnail: "", views: "9.5K+" },
  { id: 18, title: "Health Awareness Reel 18", category: "diabetes", url: "https://www.instagram.com/reel/DVX-p39Etqm/", thumbnail: "", views: "3.5K+" },
];

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isMuted, setIsMuted] = useState(true);
  const [expandedEpisodes, setExpandedEpisodes] = useState<
    Record<number, boolean>
  >({});
  const videoRef = useRef<HTMLVideoElement>(null);
  const episodesRef = useRef<HTMLDivElement>(null);

  /** Sends someone from the auto-playing preview to the full-length players. */
  const goToFullEpisodes = () => {
    setActiveCategory("obesity");
    // The section only renders after the filter change, so wait a frame.
    requestAnimationFrame(() => {
      episodesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const filteredVideos =
    activeCategory === "all"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  // The Obesity episodes are hosted here rather than on Instagram, so they play
  // as full-length players instead of the 9:16 reel embed, and only appear
  // under All Videos and Obesity.
  const showEpisodes =
    activeCategory === "all" || activeCategory === "obesity";
  const filteredEpisodes = showEpisodes ? INSIGHT_VIDEOS : [];

  const extractShortcode = (url: string) => {
    const match = url.match(/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/);
    return match && match[1] ? match[1] : "";
  };

  return (
    <Layout>
      <SEOHead
        title="Health Videos by Dr. Darshana Reddy"
        description="Watch health awareness videos by Dr. Darshana Reddy on diabetes management, respiratory health, lifestyle wellness, and preventive medicine tips."
        canonical="/videos"
        ogType="video.other"
        jsonLd={breadcrumbJsonLd([{ name: "Videos", path: "/videos" }])}
      />
      <div className="section-padding bg-gray-50 min-h-screen">
        <div className="container-max">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Health Awareness & Insights
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Informative videos by Dr. Darshana Reddy on managing diabetes,
              respiratory health, and lifestyle wellness.
            </p>
          </div>

          {/* Featured Video */}
          <div className="mb-16 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-3xl p-6 md:p-8 border border-accent/20 shadow-lg animate-slide-up">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-bold">
                Featured
              </span>
              <span className="text-xs text-muted-foreground">
                23rd May 2026
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-primary mb-2">
              CME Programme — Lifestyle Diseases &amp; Preventive Medicine
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              23rd May 2026 — CME Programme on lifestyle diseases and preventive
              medicine.
            </p>
            <div className="rounded-2xl overflow-hidden shadow-xl bg-black relative">
              <video
                ref={videoRef}
                className="w-full aspect-video"
                playsInline
                muted={isMuted}
                loop
                autoPlay
                preload="auto"
              >
                <source src="/CME-Programme.mp4" type="video/mp4" />
              </video>
              <button
                onClick={toggleMute}
                className="absolute bottom-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all hover:scale-110 backdrop-blur-sm border border-white/20"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Latest Insight — Auto-playing Health Insight Slider.
              Hidden on the Obesity filter, where these same episodes are listed
              in full just below and a second copy autoplaying over the top
              starves the player people are actually trying to watch. */}
          {activeCategory !== "obesity" && (
            <div className="mb-16 bg-gradient-to-br from-accent/5 via-primary/5 to-accent/5 rounded-3xl p-6 md:p-8 border border-primary/20 shadow-lg animate-slide-up">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                  Featured · Latest Insight
                </span>
                <span className="text-xs text-muted-foreground">
                  Auto-plays every 7 seconds
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-2">
                Obesity &amp; Metabolic Health Series by Dr. Darshana
              </h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
                Dr. Darshana Reddy's Obesity &amp; Metabolic Health series — how
                obesity works as a disease, what GLP-1 medicines really do, and
                how to set expectations that hold up. These are previews; the
                complete episodes are below.
              </p>
              <button
                onClick={goToFullEpisodes}
                className="mb-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:opacity-90"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                Watch the full episodes
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <HealthInsightSlider />
            </div>
          )}

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-slide-up">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border-2",
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                    : "bg-white text-muted-foreground border-gray-100 hover:border-accent hover:text-accent",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Obesity & Metabolic Health Episodes — full-length players */}
          {filteredEpisodes.length > 0 && (
            <div className="mb-16" ref={episodesRef}>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-bold">
                  Obesity &amp; Metabolic Health
                </span>
                <span className="text-xs text-muted-foreground">
                  {filteredEpisodes.length} episodes · watch in full
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-2">
                Obesity Series by Dr. Darshana
              </h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
                Each episode is played here in full — no reel cut-offs. Book the
                Obesity Clinic afterwards to turn what you watch into a plan.
              </p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredEpisodes.map((ep, idx) => (
                  <div
                    key={ep.id}
                    className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 animate-slide-up"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    {/* The episodes are vertical reels, so they keep a 9:16 frame
                        rather than being letterboxed into a landscape player. */}
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={ep.poster || undefined}
                      className="w-full aspect-[9/16] bg-gray-900 object-cover"
                    >
                      <source src={ep.src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-wider">
                        <span className="text-accent underline decoration-accent/30 underline-offset-4">
                          {ep.episode} · Obesity
                        </span>
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {ep.duration}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-primary group-hover:text-accent transition-colors leading-tight">
                        {ep.title}
                      </h4>
                      <p
                        className={cn(
                          "mt-2 text-sm text-muted-foreground leading-relaxed",
                          !expandedEpisodes[ep.id] && "line-clamp-4",
                        )}
                      >
                        {ep.description}
                      </p>
                      <button
                        onClick={() =>
                          setExpandedEpisodes((prev) => ({
                            ...prev,
                            [ep.id]: !prev[ep.id],
                          }))
                        }
                        className="mt-1 text-xs font-semibold text-accent hover:underline"
                      >
                        {expandedEpisodes[ep.id] ? "Show less" : "Read more..."}
                      </button>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {ep.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-full bg-primary/5 px-2.5 py-1 text-[11px] font-semibold text-primary"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={OBESITY_CLINIC.bookPath}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors"
                      >
                        Book the Obesity Clinic
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((video, idx) => (
              <div
                key={video.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 animate-slide-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Inline Video Player */}
                <div className="relative aspect-[9/16] overflow-hidden bg-gray-200">
                  <iframe
                    src={`https://www.instagram.com/reel/${extractShortcode(video.url)}/embed`}
                    title={video.title}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-wider">
                    <span className="text-accent underline decoration-accent/30 underline-offset-4">
                      {categories.find((c) => c.id === video.category)?.label}
                    </span>
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Play className="w-3 h-3" /> {video.views}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors line-clamp-2 leading-tight">
                    {video.title}
                  </h3>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    Open on Instagram
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredVideos.length === 0 && filteredEpisodes.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
              <p className="text-muted-foreground text-lg">
                No videos found in this category.
              </p>
            </div>
          )}
        </div>
      </div>

      <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -mr-48 -mt-48 blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full -ml-36 -mb-36 blur-3xl opacity-50" />
        <div className="container-max text-center relative z-10">
          <h2 className="text-white mb-6">Stay Informed on Instagram</h2>
          <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Follow Dr. Darshana Reddy for daily tips, live Q&A sessions, and the
            latest in internal medicine and lifestyle wellness.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-10 py-4 rounded-xl font-bold hover:scale-105 transition-all shadow-xl group"
          >
            <Instagram className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            Follow @your_lifestyle_doctor
          </a>
        </div>
      </section>
    </Layout>
  );
}
