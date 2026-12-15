import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  BookOpen,
  Camera,
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  MessageCircle,
  Palette,
  PenLine,
  Send,
  Share2,
  Trash2,
  Twitter,
} from 'lucide-react';
import {
  AffiliateOffer,
  BLOG_THEME_PALETTES,
  BlogColorTheme,
  BlogPost,
  DirectProduct,
} from '../types';
import { ResilientImage } from './ResilientImage';
import { markdownToBlocks } from '../utils/editorialBlocks';
import { StoryBlocksRenderer } from './EditorialRichBlocks';
import { AdSenseSlot } from './AdSenseSlot';
import { useFirebaseApp } from '../context/FirebaseContext';
import { compressImageFileToDataUrl } from '../firebase';

interface ArticleReaderProps {
  post: BlogPost;
  offersMap?: Record<string, AffiliateOffer>;
  directProductsMap?: Record<string, DirectProduct>;
  onBack: () => void;
  onSelectPost?: (post: BlogPost) => void;
  onEditInEditor?: (post: BlogPost) => void;
  onDeletePost?: (post: BlogPost) => Promise<void> | void;
  onChangeCoverImage?: (
    post: BlogPost,
    nextCoverImageKey: string
  ) => Promise<void> | void;
}

const THEME_ORDER: BlogColorTheme[] = [
  'classic',
  'sage',
  'terracotta',
  'slate',
  'midnight',
];

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  post,
  onBack,
  onSelectPost,
  onEditInEditor,
  onDeletePost,
  onChangeCoverImage,
}) => {
  const { publishedPosts, recordPostView, siteConfig } = useFirebaseApp();
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeTheme, setActiveTheme] = useState<BlogColorTheme>(
    post.theme || 'classic'
  );
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [coverBusy, setCoverBusy] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [sidebarSubscribeEmail, setSidebarSubscribeEmail] = useState('');
  const [isSidebarSubscribed, setIsSidebarSubscribed] = useState(false);

  function handleCopyLink() {
    const url = window.location.href;
    void navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  }

  function handleShare(
    platform: 'telegram' | 'whatsapp' | 'twitter' | 'linkedin' | 'email'
  ) {
    const url = window.location.href;
    const title = post.title;
    if (platform === 'telegram') {
      window.open(
        `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else if (platform === 'whatsapp') {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else if (platform === 'twitter') {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else if (platform === 'linkedin') {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else if (platform === 'email') {
      window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
        `Read this dispatch on Pickras: ${title}\n\n${url}`
      )}`;
    }
  }

  function handleSubscribeSubmit(e: React.FormEvent, isSidebar = false) {
    e.preventDefault();
    const emailToUse = (isSidebar ? sidebarSubscribeEmail : subscribeEmail).trim();
    if (!emailToUse || !emailToUse.includes('@')) return;
    try {
      const existing = JSON.parse(
        localStorage.getItem('pickras_blog_subscribers') || '[]'
      );
      if (!existing.includes(emailToUse)) {
        existing.push(emailToUse);
        localStorage.setItem(
          'pickras_blog_subscribers',
          JSON.stringify(existing)
        );
      }
    } catch {
      // ignore storage errors
    }
    if (isSidebar) {
      setIsSidebarSubscribed(true);
      setSidebarSubscribeEmail('');
    } else {
      setIsSubscribed(true);
      setSubscribeEmail('');
    }
  }

  useEffect(() => {
    setActiveTheme(post.theme || 'classic');
    setConfirmDelete(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    recordPostView(post);
  }, [post.id, post.theme]);

  useEffect(() => {
    function handleScroll() {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setScrollProgress(ratio);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !onChangeCoverImage) return;
    setCoverBusy(true);
    try {
      const compressed = await compressImageFileToDataUrl(file);
      await onChangeCoverImage(post, compressed);
    } catch {
      // ignore invalid file errors
    } finally {
      setCoverBusy(false);
      if (coverInputRef.current) {
        coverInputRef.current.value = '';
      }
    }
  }

  const palette =
    BLOG_THEME_PALETTES[activeTheme] || BLOG_THEME_PALETTES.classic;

  const blocks = useMemo(() => markdownToBlocks(post.content), [post.content]);

  const relatedPosts = useMemo(() => {
    const others = publishedPosts.filter((p) => p.id !== post.id);
    const sameCategory = others.filter((p) => p.category === post.category);
    const diffCategory = others.filter((p) => p.category !== post.category);
    return [...sameCategory, ...diffCategory].slice(0, 4);
  }, [publishedPosts, post.id, post.category]);

  const sectionHeadings = useMemo(
    () =>
      blocks
        .filter(
          (b): b is Extract<typeof b, { type: 'heading' }> =>
            b.type === 'heading' && Boolean(b.text.trim())
        )
        .map((b) => b.text.trim()),
    [blocks]
  );

  return (
    <div
      className={`relative transition-colors duration-200 ${palette.canvasClass}`}
    >
      {onChangeCoverImage && (
        <input
          ref={coverInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => void handleCoverUpload(e)}
          className="hidden"
        />
      )}

      {/* Subtle compositor-only reading progress line */}
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-transparent z-40 pointer-events-none">
        <div
          className="h-full bg-[#9A3412] origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <article className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {/* Top Utility Navigation */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 pb-8 border-b ${palette.borderClass}`}
        >
          <button
            type="button"
            onClick={onBack}
            className={`inline-flex items-center gap-2 text-sm font-medium ${palette.mutedClass} hover:${palette.textClass} transition-colors cursor-pointer whitespace-nowrap shrink-0`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Reader Color Theme Switcher */}
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border ${palette.borderClass} ${palette.surfaceClass}`}
              title="Reading color theme"
            >
              <Palette className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              {THEME_ORDER.map((tId) => {
                const cfg = BLOG_THEME_PALETTES[tId];
                const selected = activeTheme === tId;
                return (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => setActiveTheme(tId)}
                    aria-label={`Switch reading theme to ${cfg.label}`}
                    title={cfg.label}
                    className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                      selected
                        ? 'scale-110 ring-2 ring-[#9A3412] border-transparent'
                        : 'border-stone-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: cfg.swatchHex }}
                  />
                );
              })}
            </div>

            {onChangeCoverImage && (
              <button
                type="button"
                disabled={coverBusy}
                onClick={() => coverInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-900 bg-white border border-stone-200 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Camera className="w-3.5 h-3.5 text-[#9A3412]" />
                <span>{coverBusy ? 'Saving...' : 'Change Cover Photo'}</span>
              </button>
            )}

            {onEditInEditor && (
              <button
                type="button"
                onClick={() => onEditInEditor(post)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-900 bg-[#F3EFE8] hover:bg-stone-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <PenLine className="w-3.5 h-3.5 text-[#9A3412]" />
                <span>Edit Blog</span>
              </button>
            )}

            {onDeletePost &&
              (confirmDelete ? (
                <div className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200 px-2.5 py-1.5 rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => void onDeletePost(post)}
                    className="font-semibold text-red-700 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Confirm Delete
                  </button>
                  <span className="text-red-300">·</span>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="text-stone-600 hover:text-stone-900 cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-stone-600 hover:text-red-700 bg-white border border-stone-200 hover:border-red-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              ))}
          </div>
        </div>

        {/* Editorial Header */}
        <header className="mt-8 sm:mt-10 max-w-3xl">
          <div
            className={`flex flex-wrap items-center gap-2 text-xs ${palette.mutedClass}`}
          >
            <span className="font-medium text-[#9A3412]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {post.readTimeMinutes} min read
            </span>
            <span aria-hidden="true">·</span>
            <span>By {post.authorName}</span>
            <span aria-hidden="true">·</span>
            <span>Theme: {palette.label}</span>
          </div>

          <h1
            className={`mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium ${palette.textClass} leading-[1.15] tracking-tight`}
          >
            {post.title}
          </h1>

          <p
            className={`mt-4 text-lg sm:text-xl ${palette.mutedClass} leading-relaxed`}
          >
            {post.subtitle}
          </p>

          {/* Reader Action Bar: Share & Subscribe */}
          <div className="mt-6 pt-5 border-t border-stone-200/70 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className={`font-medium mr-1 ${palette.mutedClass}`}>
                Share dispatch:
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                title="Copy Article Link"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer text-xs"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-medium">
                      Link Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleShare('telegram')}
                title="Share on Telegram"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 transition-colors cursor-pointer text-xs font-medium"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram</span>
              </button>

              <button
                type="button"
                onClick={() => handleShare('whatsapp')}
                title="Share on WhatsApp"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer text-xs font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => handleShare('twitter')}
                title="Share on X"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer text-xs font-medium"
              >
                <Twitter className="w-3.5 h-3.5" />
                <span>X</span>
              </button>

              <button
                type="button"
                onClick={() => handleShare('linkedin')}
                title="Share on LinkedIn"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors cursor-pointer text-xs font-medium"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </button>

              <button
                type="button"
                onClick={() => handleShare('email')}
                title="Share via Email"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer text-xs"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </button>
            </div>

            <a
              href="#newsletter-subscribe"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9A3412] text-white hover:bg-[#7C2D12] text-xs font-medium transition-colors cursor-pointer shrink-0"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Subscribe to Dispatches</span>
            </a>
          </div>
        </header>

        {/* Hero Visual */}
        <figure className="mt-8 sm:mt-10">
          <div
            className={`aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#F3EFE8] border ${palette.borderClass} relative`}
          >
            <ResilientImage
              imageKey={post.coverImageKey}
              alt={post.title}
              fallbackLabel={post.title}
              className="w-full h-full object-cover"
            />
            {onChangeCoverImage && (
              <button
                type="button"
                disabled={coverBusy}
                onClick={() => coverInputRef.current?.click()}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-900 bg-white/95 hover:bg-white border border-stone-300 rounded-lg shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Camera className="w-3.5 h-3.5 text-[#9A3412]" />
                <span>{coverBusy ? 'Saving...' : 'Change Photo'}</span>
              </button>
            )}
          </div>
          <figcaption
            className={`mt-2.5 text-xs font-serif italic ${palette.mutedClass}`}
          >
            Editorial field documentation — {post.category} · {post.publishedLabel}
          </figcaption>
        </figure>

        {/* Asymmetric Reading Grid: 70% Essay / 30% Sticky Blog Reading Rail */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Essay Column */}
          <div className="lg:col-span-8 max-w-2xl">
            {post.disclosureText && (
              <div
                className={`mb-8 py-3.5 px-4 rounded-lg border text-xs leading-relaxed ${
                  palette.isDark
                    ? 'bg-[#1E2126] border-stone-800 text-stone-300'
                    : 'bg-white/80 border-stone-200/80 text-stone-600'
                }`}
              >
                <span
                  className={`font-semibold ${
                    palette.isDark ? 'text-stone-100' : 'text-stone-800'
                  }`}
                >
                  Editorial Note:{' '}
                </span>
                {post.disclosureText}
              </div>
            )}

            <StoryBlocksRenderer
              blocks={blocks}
              enableDropCap={true}
              articleTheme={activeTheme}
            />

            {/* End of Essay Share & Engagement */}
            <div className="mt-12 pt-8 border-t border-stone-200/80 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif text-base font-medium text-stone-900">
                    Enjoyed this dispatch? Share with your network:
                  </h4>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Help independent editorial essays reach thoughtful readers worldwide.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium cursor-pointer transition-colors"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare('telegram')}
                    className="p-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 cursor-pointer"
                    title="Share on Telegram"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare('whatsapp')}
                    className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 cursor-pointer"
                    title="Share on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare('twitter')}
                    className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                    title="Share on X"
                  >
                    <Twitter className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare('linkedin')}
                    className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 cursor-pointer"
                    title="Share on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare('email')}
                    className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                    title="Share via Email"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Newsletter Subscription Box */}
              <div
                id="newsletter-subscribe"
                className="p-6 sm:p-8 bg-white border border-stone-200/90 rounded-2xl shadow-sm text-stone-900 space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9A3412]">
                  <Bell className="w-4 h-4" />
                  <span>Pickras Editorial Newsletter</span>
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-900 leading-snug">
                    Subscribe to Pickras Dispatches
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    Get full-length editorial essays, field notes, and studio dispatches delivered straight to your inbox without algorithms or clutter. Free and open to everyone.
                  </p>
                </div>

                {isSubscribed ? (
                  <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-xs text-emerald-800">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-medium">
                      Thank you for subscribing! You are now on the Pickras reader list for future dispatches.
                    </span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => handleSubscribeSubmit(e, false)}
                    className="flex flex-col sm:flex-row items-stretch gap-2.5 pt-1"
                  >
                    <input
                      type="email"
                      required
                      value={subscribeEmail}
                      onChange={(e) => setSubscribeEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="flex-1 px-3.5 py-2.5 text-xs bg-[#FBF9F5] border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412] text-stone-900"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Subscribe Free
                    </button>
                  </form>
                )}
              </div>

              <AdSenseSlot
                enabled={siteConfig.adsenseEnabled}
                publisherId={siteConfig.adsensePublisherId}
                slotId={siteConfig.adsenseBlogSlotId}
                format="auto"
              />
            </div>
          </div>

          {/* Sticky Margin Rail: Pure Blog Outline + More From the Blog */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 bg-white border border-stone-200/90 rounded-xl p-6 space-y-6 text-stone-900">
            {/* Sidebar Compact Subscribe Box */}
            <div className="p-4 bg-[#FBF9F5] border border-stone-200 rounded-xl space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#9A3412]">
                <Bell className="w-3.5 h-3.5" />
                <span>Reader Subscription</span>
              </div>
              <h4 className="font-serif text-sm font-semibold text-stone-900">
                Get Future Dispatches
              </h4>
              <p className="text-[11px] text-stone-600 leading-relaxed">
                Join readers receiving Pickras long-form essays and field guides.
              </p>
              {isSidebarSubscribed ? (
                <div className="text-[11px] font-medium text-emerald-700 bg-emerald-50 p-2 rounded border border-emerald-200 flex items-center gap-1.5">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>Subscribed! Welcome aboard.</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => handleSubscribeSubmit(e, true)}
                  className="space-y-2 pt-1"
                >
                  <input
                    type="email"
                    required
                    value={sidebarSubscribeEmail}
                    onChange={(e) => setSidebarSubscribeEmail(e.target.value)}
                    placeholder="Your email address..."
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:border-[#9A3412]"
                  />
                  <button
                    type="submit"
                    className="w-full px-3 py-1.5 text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#9A3412] rounded-lg cursor-pointer transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
            {sectionHeadings.length > 0 && (
              <div className="pb-5 border-b border-stone-200/80">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#9A3412]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>In This Dispatch</span>
                </div>
                <ol className="mt-3 space-y-2 text-xs text-stone-700 list-decimal list-inside">
                  {sectionHeadings.map((heading, idx) => (
                    <li key={idx} className="leading-snug">
                      {heading}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div>
              <div className="pb-3 border-b border-stone-200/80">
                <span className="text-xs font-medium text-stone-500">
                  Pickras Blog Archive
                </span>
                <h3 className="mt-0.5 font-serif text-lg font-medium text-stone-900">
                  More From the Blog
                </h3>
              </div>

              {relatedPosts.length === 0 ? (
                <p className="py-5 text-xs text-stone-500">
                  Explore more essays and dispatches from the main Blog index.
                </p>
              ) : (
                <div className="mt-3 divide-y divide-stone-200/80">
                  {relatedPosts.map((rel) => (
                    <div key={rel.id} className="py-3.5 first:pt-1 last:pb-0">
                      <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                        <span className="font-medium text-[#9A3412]">
                          {rel.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {rel.readTimeMinutes} min read
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectPost ? onSelectPost(rel) : onBack()
                        }
                        className="mt-1 text-left group inline-flex items-start justify-between gap-2 w-full cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-stone-900 group-hover:text-[#9A3412] transition-colors leading-snug line-clamp-2">
                          {rel.title}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#9A3412] shrink-0 mt-0.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
};
