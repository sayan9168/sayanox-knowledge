/**
 * UI translations + language helpers for the bilingual (bn / en) site.
 *
 * Bengali is the default language (root routes: /, /wiki/..., /category/...).
 * English lives under the /en/ prefix (e.g. /en/, /en/wiki/en/... is NOT used —
 * English article URLs are /wiki/en/<slug>/ so the wiki route stays unified).
 */

export type Lang = 'bn' | 'en';

export const DEFAULT_LANG: Lang = 'bn';

/** URL prefix for a language ('' for Bengali, 'en/' for English). */
export function langPrefix(lang: Lang): string {
  return lang === 'en' ? 'en/' : '';
}

/** Detect language from an article slug ("en/foo" → en, "foo" → bn). */
export function langFromSlug(slug: string): Lang {
  return slug.startsWith('en/') ? 'en' : 'bn';
}

/** Counterpart slug in the other language ("en/foo" ↔ "foo"). */
export function counterpartSlug(slug: string): string {
  return slug.startsWith('en/') ? slug.slice(3) : `en/${slug}`;
}

/**
 * Category name in the other language.
 * Bengali categories and English categories are paired 1:1 so that
 * Example: /category/<Bengali name>/ and /en/category/<English name>/ list the paired categories.
 */
const CATEGORY_PAIRS: Record<string, string> = {
  'ভাষা': 'Languages',
  'দেশ ও ভূগোল': 'Countries & Geography',
  'প্রযুক্তি': 'Technology',
  'প্রকল্প': 'Project'
};

export function categoryIn(category: string, lang: Lang): string {
  if (lang === 'en') return CATEGORY_PAIRS[category] ?? category;
  const entry = Object.entries(CATEGORY_PAIRS).find(([, en]) => en === category);
  return entry ? entry[0] : category;
}

/** Icon per category (used on home-page cards + sidebar). */
export const CATEGORY_ICONS: Record<string, string> = {
  'ভাষা': '🌐',
  'Languages': '🌐',
  'দেশ ও ভূগোল': '🗺️',
  'Countries & Geography': '🗺️',
  'প্রযুক্তি': '💻',
  'Technology': '💻',
  'প্রকল্প': '📚',
  'ব্যক্তিত্ব': '👤',
  'ইতিহাস': '🏛️',
  'সাহিত্য': '📜',
  'প্রকৃতি': '🌿',
  'বিজ্ঞান': '🔬',
  'স্থান': '📍',
  'Project': '📚'
};

export function categoryIcon(category: string): string {
  return CATEGORY_ICONS[category] ?? '📖';
}

/** All UI strings. */
export const ui = {
  bn: {
    siteName: 'Sayanox Knowledge',
    tagline: 'বাংলা-প্রথম মুক্ত স্থির জ্ঞানকোষ',
    taglineFull: 'বাংলা-প্রথম মুক্ত স্থির জ্ঞানকোষ — কোনো ডাটাবেস বা সার্ভার ছাড়াই',
    home: 'হোম',
    searchPlaceholder: 'অনুসন্ধান করুন... (Ctrl+K)',
    searchLabel: 'জ্ঞানকোষ অনুসন্ধান',
    searchNoResult: 'কোনো ফলাফল পাওয়া যায়নি',
    searchCount: '{n}টি ফলাফল পাওয়া গেছে',
    categories: 'বিষয়সমূহ',
    articles: 'নিবন্ধ',
    articleCount: (n: number) => `${n} টি নিবন্ধ`,
    recentArticles: 'সাম্প্রতিক নিবন্ধ',
    allArticles: 'সব নিবন্ধ',
    allArticlesTitle: 'সব নিবন্ধ',
    allArticlesDesc: 'Sayanox Knowledge-এর সব নিবন্ধের তালিকা',
    viewAll: 'সব নিবন্ধ দেখুন →',
    tags: 'ট্যাগসমূহ',
    tagsTitle: 'ট্যাগসমূহ',
    tagsDesc: 'Sayanox Knowledge-এর সব ট্যাগের তালিকা',
    tagCount: (n: number) => `${n} টি ট্যাগ`,
    tag: 'ট্যাগ',
    backToHome: '← হোমে ফিরে যান',
    backToTags: '← সব ট্যাগ',
    homeLink: 'হোম',
    articleOfDay: 'আজকের নিবন্ধ',
    yourBookmarks: 'আপনার বুকমার্কসমূহ',
    statsArticles: 'নিবন্ধ',
    statsCategories: 'বিষয়',
    statsTags: 'ট্যাগ',
    heroTitle: 'Sayanox Knowledge',
    heroText:
      'বাংলা ও ইংরেজিতে মুক্ত, সহজে সম্পাদনযোগ্য জ্ঞানকোষ। কোনো ডাটাবেস বা সার্ভারের প্রয়োজন নেই — সব নিবন্ধ মার্কডাউন ফাইল এবং GitHub Pages-এ বিনামূল্যে হোস্ট হয়।',
    footerText:
      'মুক্ত বাংলা জ্ঞানকোষ। সমস্ত বিষয়বস্তু CC BY-SA 4.0 লাইসেন্সের অধীনে।',
    about: 'প্রকল্প সম্পর্কে',
    sitemap: 'সাইটম্যাপ',
    randomArticle: 'যেকোনো নিবন্ধ পড়ুন',
    randomTitle: 'যেকোনো নিবন্ধ (র‍্যান্ডম)',
    themeToggle: 'লাইট / ডার্ক মোড',
    menu: 'মেনু',
    sidebarToggle: 'সাইডবার দেখান/লুকান',
    backToTop: 'উপরে যান',
    breadcrumb: 'ব্রেডক্রাম্ব',
    categoryLabel: 'বিষয়',
    lastUpdated: 'সর্বশেষ হালনাগাদ',
    readingTime: (m: number) => `📖 পড়তে সময়: ~${m} মিনিট`,
    words: (n: number) => `${n} শব্দ`,
    share: '↗ শেয়ার করুন',
    copyLink: '🔗 লিংক কপি',
    copied: '✓ কপি হয়েছে!',
    bookmark: '🔖 বুকমার্ক করুন',
    bookmarked: '⭐ বুকমার্ক করা হয়েছে',
    print: '🖨 ছাপুন',
    fontSmall: 'হরফ ছোট করুন',
    fontLarge: 'হরফ বড় করুন',
    editOnGitHub: '✎ GitHub-এ সম্পাদনা',
    toc: 'সূচিপত্র',
    related: 'সম্পর্কিত নিবন্ধ',
    prev: 'আগের',
    next: 'পরের',
    prevNextLabel: 'আগের ও পরের নিবন্ধ',
    readInEnglish: 'Read this article in English →',
    readInBengali: 'এই নিবন্ধটি বাংলায় পড়ুন →',
    notFoundTitle: 'পাতা পাওয়া যায়নি',
    notFoundDesc: '৪০৪ — পাতা পাওয়া যায়নি',
    notFoundText: 'দুঃখিত, আপনি যে পাতাটি খুঁজছেন তা পাওয়া যায়নি।',
    notFoundHome: 'হোম পেজে ফিরে যান',
    notFoundSearch: 'অথবা উপরের অনুসন্ধান বক্স ব্যবহার করুন।',
    categoryTitle: (c: string) => `${c} — বিষয়`,
    categoryDesc: (c: string) => `${c} বিষয়ের সব নিবন্ধ`,
    tagTitle: (t: string) => `ট্যাগ: ${t}`,
    tagDesc: (t: string) => `"${t}" ট্যাগের সব নিবন্ধ`,
    locale: 'bn_BD',
    dateLocale: 'bn-BD',
    sortLocale: 'bn',
    rssTitle: 'Sayanox Knowledge',
    rssDesc: 'বাংলা-প্রথম মুক্ত স্থির জ্ঞানকোষ — কোনো ডাটাবেস বা সার্ভার ছাড়াই',
    langName: 'বাংলা',
    otherLangName: 'English'
  },
  en: {
    siteName: 'Sayanox Knowledge',
    tagline: 'Bengali-first free static encyclopedia',
    taglineFull: 'Bengali-first free static encyclopedia — no database, no server',
    home: 'Home',
    searchPlaceholder: 'Search... (Ctrl+K)',
    searchLabel: 'Search the encyclopedia',
    searchNoResult: 'No results found',
    searchCount: '{n} results found',
    categories: 'Categories',
    articles: 'Articles',
    articleCount: (n: number) => `${n} article${n === 1 ? '' : 's'}`,
    recentArticles: 'Recent Articles',
    allArticles: 'All Articles',
    allArticlesTitle: 'All Articles',
    allArticlesDesc: 'Every article in Sayanox Knowledge',
    viewAll: 'View all articles →',
    tags: 'Tags',
    tagsTitle: 'Tags',
    tagsDesc: 'Every tag in Sayanox Knowledge',
    tagCount: (n: number) => `${n} tag${n === 1 ? '' : 's'}`,
    tag: 'Tag',
    backToHome: '← Back to home',
    backToTags: '← All tags',
    homeLink: 'Home',
    articleOfDay: 'Article of the Day',
    yourBookmarks: 'Your Bookmarks',
    statsArticles: 'Articles',
    statsCategories: 'Categories',
    statsTags: 'Tags',
    heroTitle: 'Sayanox Knowledge',
    heroText:
      'A free, easy-to-edit encyclopedia in Bengali and English. No database or server needed — every article is a Markdown file, hosted free on GitHub Pages.',
    footerText:
      'Free Bengali encyclopedia. All content is under the CC BY-SA 4.0 license.',
    about: 'About the project',
    sitemap: 'Sitemap',
    randomArticle: 'Read a random article',
    randomTitle: 'Random article',
    themeToggle: 'Light / dark mode',
    menu: 'Menu',
    sidebarToggle: 'Show/hide sidebar',
    backToTop: 'Back to top',
    breadcrumb: 'Breadcrumb',
    categoryLabel: 'Category',
    lastUpdated: 'Last updated',
    readingTime: (m: number) => `📖 Reading time: ~${m} min`,
    words: (n: number) => `${n} words`,
    share: '↗ Share',
    copyLink: '🔗 Copy link',
    copied: '✓ Copied!',
    bookmark: '🔖 Bookmark',
    bookmarked: '⭐ Bookmarked',
    print: '🖨 Print',
    fontSmall: 'Smaller text',
    fontLarge: 'Larger text',
    editOnGitHub: '✎ Edit on GitHub',
    toc: 'Contents',
    related: 'Related Articles',
    prev: 'Previous',
    next: 'Next',
    prevNextLabel: 'Previous and next articles',
    readInEnglish: 'Read this article in English →',
    readInBengali: 'এই নিবন্ধটি বাংলায় পড়ুন →',
    notFoundTitle: 'Page not found',
    notFoundDesc: '404 — Page not found',
    notFoundText: 'Sorry, the page you are looking for could not be found.',
    notFoundHome: 'Back to the home page',
    notFoundSearch: 'or use the search box above.',
    categoryTitle: (c: string) => `${c} — Category`,
    categoryDesc: (c: string) => `All articles in ${c}`,
    tagTitle: (t: string) => `Tag: ${t}`,
    tagDesc: (t: string) => `All articles tagged "${t}"`,
    locale: 'en_US',
    dateLocale: 'en-US',
    sortLocale: 'en',
    rssTitle: 'Sayanox Knowledge (English)',
    rssDesc: 'Bengali-first free static encyclopedia — English articles',
    langName: 'English',
    otherLangName: 'বাংলা'
  }
} as const;

export type Ui = (typeof ui)['bn'];
