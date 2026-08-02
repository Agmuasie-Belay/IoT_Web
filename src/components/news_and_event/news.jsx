import React from "react";
import { Link, useParams } from "react-router-dom";
import { Printer, Share2 } from "lucide-react";

// Dynamic JSON Data Source
const articleData = {  
  articles: [
    {
      slug: "digital-transformation",
      id: "uog-iot-2026-08-02",
      category: "RESEARCH & FACULTY",
      title: "Accelerating Digital Transformation: CMU-Africa and UoG IoT Partner on Tech Infrastructure",
      subtitle: "Faculty and researchers at the Institute of Technology collaborate under the AFRETEC network to boost software engineering capabilities and regional data initiatives.",
      author: "UoG Communications & Public Relations",
      publishDate: "August 2, 2026",
      heroImage: {
        url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
        caption: "Delegates and engineering staff tour the computer software laboratories at Tewodros Campus, evaluating ongoing digital transformation projects.",
        credit: "Photo: UoG Public Relations / IoT Media"
      },
      paragraphs: [
        "In an initiative to advance engineering solutions tailored to regional needs, the University of Gondar Institute of Technology (UoG IoT) has expanded its international academic partnerships under the African Engineering Council and AFRETEC network framework.",
        "Originally inaugurated in July 2010 to answer national priorities in science and technology, the Institute of Technology has expanded from its foundational departments in Civil, Electrical, Mechanical, and Hydraulic Engineering to encompass state-of-the-art innovation hubs in Software Engineering and Industrial Automation."
      ],
      highlightQuote: "Engineering at Gondar is focused on solving immediate community and industrial challenges—from localized agricultural technology transfer to sustainable water management across the Amhara region.",
      secondaryImage: {
        url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
        caption: "Engineering researchers working on hydraulic modeling and computer network system tests at Tewodros Campus.",
        credit: "Photo: UoG IoT Lab Center"
      },
      remainingParagraphs: [
        "As part of recent research initiatives, IoT faculty members have engaged in joint staff mobility programs with European and pan-African universities, working to integrate AI and real-time data collection into local infrastructure planning.",
        "Moving forward, UoG IoT aims to expand its postgraduate research programs while providing technical training for mid-career engineers and developers across northern Ethiopia."
      ],
      tags: [
        "Electrical & Computer Engineering",
        "Software Engineering",
        "Civil Engineering",
        "Mechanical Engineering",
        "Technology Transfer",
        "AFRETEC"
      ],
      relatedNews: [
        {
          id: "rel-1",
          slug: "digital-transformation",
          title: "UoG IoT Staff Participate in Erasmus+ Mobility Program in Europe",
          date: "June 2025",
          image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=200&q=80"
        },
        {
          id: "rel-2",
          slug: "digital-transformation",
          title: "Annual Research Conference Highlights Technology Transfer for Community Impact",
          date: "May 2025",
          image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=200&q=80"
        }
      ]
    },
    {
      slug: "student-innovation-showcase",
      title: "Annual Student Innovation Showcase Winners Announced",
      subtitle: "Over 40 student-led research teams presented projects ranging from micro-grid energy systems to climate-resilient agriculture.",
      publishDate: "October 12, 2025"
    },
    {
      slug: "research-partnership",
      title: "New International Research Partnership Established with ETH Zürich",
      subtitle: "A new bilateral agreement will allow joint faculty publications and doctoral student exchange programs starting next semester.",
      publishDate: "September 28, 2025"
    }
  ]
};

export default function StanfordStyleArticle() {
  const { slug } = useParams();
  const { articles } = articleData;
  const activeArticle = articles.find((entry) => entry.slug === slug) || articles[0];
  const { category, title, subtitle, author, publishDate, heroImage, paragraphs, highlightQuote, secondaryImage, remainingParagraphs, tags, relatedNews } = activeArticle;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: subtitle,
          url: window.location.href,
        });
        return;
      } catch {
        // Ignore cancellation and fall back to clipboard
      }
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      window.alert("Link copied to clipboard");
    }
  };

  return (
    <div className="min-h-screen w-full bg-white font-sans text-slate-900 antialiased py-10 px-30">
      <main className="mx-auto w-full max-w-none px-0 sm:px-0 lg:px-0 xl:px-0">
        
        {/* Category Topic Header (Stanford Red/Cardinal Style Accent) */}
        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-red-800">
            {category}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl font-normal leading-tight text-slate-900 sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <div className="mt-4 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-red-800 hover:text-red-800"
          >
            <Printer size={16} />
            Print
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-red-800 hover:text-red-800"
          >
            <Share2 size={16} />
            Share
          </button>
        </div>

        {/* Byline / Date */}
        <div className="mt-6 mb-8 flex items-center gap-3 text-sm text-slate-600">
          <span className="font-semibold text-slate-800">{author}</span>
          <span>•</span>
          <time className="text-slate-500">{publishDate}</time>
        </div>

        <div className="w-full">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
            {/* Main Article Content */}
            <article className="w-full lg:w-[70%]">
              {/* Hero Image */}
              <figure className="mb-8">
                <img
                  src={heroImage.url}
                  alt={title}
                  className="h-auto w-full object-cover"
                />
                <figcaption className="mt-3 text-xs leading-relaxed text-slate-600">
                  <span className="font-medium text-slate-700">{heroImage.caption}</span>{" "}
                  <span className="text-slate-500">{heroImage.credit}</span>
                </figcaption>
              </figure>

              {/* Prose Copy - Clean Serif Body Text (Stanford News Signature) */}
              <div className="prose prose-slate max-w-none font-serif text-lg leading-relaxed text-slate-800">
                {paragraphs.map((p, index) => (
                  <p key={index} className="mb-6">{p}</p>
                ))}

                {/* Large Pull Quote */}
                {highlightQuote && (
                  <figure className="my-10 border-t-2 border-b-2 border-slate-200 py-8">
                    <blockquote className="font-serif text-2xl leading-snug text-red-900 italic">
                      “{highlightQuote}”
                    </blockquote>
                  </figure>
                )}

                {/* Secondary Image */}
                {secondaryImage && (
                  <figure className="my-8">
                    <img
                      src={secondaryImage.url}
                      alt="Secondary content"
                      className="h-auto w-full object-cover"
                    />
                    <figcaption className="mt-3 text-xs leading-relaxed text-slate-600">
                      <span className="font-medium text-slate-700">{secondaryImage.caption}</span>{" "}
                      <span className="text-slate-500">{secondaryImage.credit}</span>
                    </figcaption>
                  </figure>
                )}

                {remainingParagraphs.map((p, index) => (
                  <p key={`rem-${index}`} className="mb-6">{p}</p>
                ))}
              </div>

              {/* Tags / Topics Footer */}
              <div className="mt-12 border-t border-slate-200 pt-6 font-sans">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Topics</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="cursor-pointer bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-red-800 hover:text-white transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <aside className="w-full lg:w-[30%] lg:sticky lg:top-6">
              <div className="rounded-sm border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-serif text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
                  Related Stories
                </h3>

                <div className="mt-6 space-y-4">
                  {relatedNews.map((item) => (
                    <Link
                      key={item.id}
                      to={`/news-and-events/${item.slug || "digital-transformation"}`}
                      className="group block space-y-2 rounded-sm border border-slate-200 bg-white p-3 transition hover:border-red-800"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-28 w-full object-cover"
                      />
                      <h4 className="font-serif text-base font-semibold leading-snug text-slate-900 group-hover:text-red-800 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500">{item.date}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <section className="mt-12 border-t border-slate-200 pt-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-serif text-xl font-bold text-slate-900">
                News List
              </h3>
              <span className="text-sm text-slate-500">Browse more stories</span>
            </div>

            <div className="mt-6 space-y-3">
              {articles.map((item) => (
                <Link
                  key={item.slug}
                  to={`/news-and-events/${item.slug}`}
                  className={`block rounded-sm border p-4 transition ${
                    item.slug === slug
                      ? "border-red-800 bg-red-50"
                      : "border-slate-200 bg-white hover:border-red-800"
                  }`}
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="font-serif text-base font-semibold text-slate-900">
                        {item.title}
                      </h4>
                      {item.subtitle && (
                        <p className="mt-1 text-sm text-slate-600">{item.subtitle}</p>
                      )}
                    </div>
                    <span className="text-sm text-slate-500">{item.publishDate}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}