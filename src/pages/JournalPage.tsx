import {useMemo, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {ArrowLeft, ArrowRight, Search} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {JOURNAL_ARTICLES, JOURNAL_TOPICS, type JournalTopic} from '../data/journalData';

export function JournalPage() {
  const {slug} = useParams<{slug?: string}>();
  const [selectedTopic, setSelectedTopic] = useState<JournalTopic | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activeArticle = useMemo(
    () => (slug ? JOURNAL_ARTICLES.find((a) => a.slug === slug) : undefined),
    [slug],
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((article) => {
      if (selectedTopic !== 'All' && article.topic !== selectedTopic) return false;
      if (
        q &&
        !article.title.toLowerCase().includes(q) &&
        !article.excerpt.toLowerCase().includes(q) &&
        !article.topic.toLowerCase().includes(q) &&
        !article.authorName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedTopic, searchQuery]);

  // Individual Article View
  if (slug) {
    if (!activeArticle) {
      return (
        <div className="py-20 bg-[#F8F5F0]">
          <PageMeta title="Article Not Found" description="Beauty Journal article not found." />
          <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
            <h1 className="font-serif text-4xl text-[#29221F]">Article Not Found</h1>
            <p className="text-sm text-[#29221F]/70">
              The Beauty Journal essay you requested is no longer at this address.
            </p>
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Beauty Journal</span>
            </Link>
          </div>
        </div>
      );
    }

    const related = JOURNAL_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(0, 2);

    return (
      <article className="py-14 lg:py-20 bg-[#F8F5F0]">
        <PageMeta title={activeArticle.title} description={activeArticle.excerpt} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#29221F]/70 hover:text-[#29221F] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Beauty Journal</span>
          </Link>

          <header className="space-y-4 pb-8 border-b border-[#E8DDD0]">
            <p className="text-xs text-[#B69A70] tracking-wide">
              {activeArticle.topic} · {activeArticle.readingTime} · {activeArticle.publishedDate}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#29221F] leading-tight">
              {activeArticle.title}
            </h1>
            <p className="text-base sm:text-lg text-[#29221F]/75 leading-relaxed">
              {activeArticle.excerpt}
            </p>
            <div className="pt-2 text-xs text-[#29221F]/65">
              Written by <strong className="text-[#29221F]">{activeArticle.authorName}</strong> ·{' '}
              {activeArticle.authorRole}
            </div>
          </header>

          <div className="my-8 aspect-[16/9] overflow-hidden bg-[#E8DDD0]">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-8 sm:p-12 space-y-8">
            {activeArticle.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#29221F]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="text-base text-[#29221F]/80 leading-[1.75]">
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <div className="p-6 bg-[#F8F5F0] border border-[#E8DDD0] space-y-2">
              <p className="text-xs uppercase tracking-wider text-[#B69A70]">
                Director’s Key Takeaway
              </p>
              <p className="font-serif text-xl text-[#29221F]">{activeArticle.takeaway}</p>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-[#E8DDD0]">
            <h2 className="font-serif text-2xl text-[#29221F] mb-6">Continue Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/journal/${item.slug}`}
                  className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 hover:border-[#B69A70] transition-colors space-y-2"
                >
                  <p className="text-xs text-[#B69A70]">
                    {item.topic} · {item.readingTime}
                  </p>
                  <h3 className="font-serif text-xl text-[#29221F]">{item.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Main Journal Index View
  const featured = JOURNAL_ARTICLES.find((a) => a.featured) || JOURNAL_ARTICLES[0];

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Beauty Journal"
        description="Editorial guides on healthy hair secrets, dimensional hair color trends, barrier skincare routines, and elevated self-care from Élora Beauty Lounge."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-10 border-b border-[#E8DDD0] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
              Editorial &amp; Education
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
              The Élora Beauty Journal
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#29221F]/75 leading-relaxed">
              Practical, honest beauty guidance written by our Beverly Hills colorists, stylists,
              and aestheticians.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#29221F]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search beauty journal articles"
              className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
            />
          </div>
        </div>

        {/* Featured Essay */}
        <section className="mt-10 bg-[#FFFFFF] border border-[#E8DDD0] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#E8DDD0]">
            <img
              src={featured.image}
              alt={featured.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B69A70]">
              Featured Story · {featured.topic} · {featured.readingTime}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#29221F] leading-tight">
              {featured.title}
            </h2>
            <p className="text-sm sm:text-base text-[#29221F]/75 leading-relaxed">
              {featured.excerpt}
            </p>
            <p className="text-xs text-[#29221F]/60">
              By {featured.authorName} · {featured.publishedDate}
            </p>
            <div className="pt-2">
              <Link
                to={`/journal/${featured.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors"
              >
                <span>Read Featured Essay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-wrap gap-2">
          {(['All', ...JOURNAL_TOPICS] as const).map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-medium border transition-colors ${
                selectedTopic === topic
                  ? 'bg-[#29221F] text-[#FFFFFF] border-[#29221F]'
                  : 'bg-[#FFFFFF] text-[#29221F] border-[#E8DDD0] hover:border-[#B69A70]'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        {filteredArticles.length === 0 ? (
          <div className="mt-8 bg-[#FFFFFF] border border-[#E8DDD0] p-12 text-center space-y-3">
            <p className="font-serif text-2xl text-[#29221F]">No matching essays found</p>
            <button
              type="button"
              onClick={() => {
                setSelectedTopic('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider"
            >
              View All Journal Essays
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-[#FFFFFF] border border-[#E8DDD0] flex flex-col justify-between group"
              >
                <div>
                  <Link to={`/journal/${article.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#E8DDD0]">
                    <img
                      src={article.image}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs text-[#B69A70]">
                      {article.topic} · {article.readingTime}
                    </p>
                    <h3 className="font-serif text-2xl text-[#29221F] leading-snug">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="hover:text-[#B69A70] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#29221F]/75 leading-relaxed">{article.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#F8F5F0] flex items-center justify-between text-xs">
                  <span className="text-[#29221F]/65">{article.authorName}</span>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="uppercase tracking-wider font-medium text-[#29221F] hover:text-[#B69A70] inline-flex items-center gap-1"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
