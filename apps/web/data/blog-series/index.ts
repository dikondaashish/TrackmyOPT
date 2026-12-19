import { trackingGuides } from './tracking-guides';
import { editorialRefreshes } from './editorial-refreshes';
import { currentUpdateArticles } from './current-updates';
import { decemberBulletinArticles } from './visa-bulletin-december-2026';
import { januaryBulletinArticles } from './visa-bulletin-january-2027';
import { sevisDsoExplainers } from './sevis-dso-explainers';
import { week4Guides } from './week-4-guides';
import { backlogGuidesNovember2026 } from './backlog-guides-2026-11';
import { statusMessageGuidesNovember2026 } from './status-message-guides-2026-11';
import { planningGuidesNovember2026 } from './planning-guides-2026-11';
import { decemberGuides2026 } from './december-guides-2026-12';
import { dataResearchArticles } from './data-research';
import { statusAndEmploymentArticles } from './status-and-employment';
import { taxArticles } from './tax';
import { topicGapGuidesOctober2026 } from './topic-gaps';
import { platformGapGuidesOctober2026 } from './platform-gaps';
import type { ResearchArticle } from './types';

/** Served by `app/blog/[slug]` — exclude articles that have their own static page.tsx */
export const researchArticles: ResearchArticle[] = [
  ...decemberGuides2026,
  ...planningGuidesNovember2026,
  ...statusMessageGuidesNovember2026,
  ...trackingGuides,
  ...januaryBulletinArticles,
  ...decemberBulletinArticles,
  ...sevisDsoExplainers,
  ...week4Guides,
  ...backlogGuidesNovember2026,
  ...currentUpdateArticles,
  ...statusAndEmploymentArticles,
  ...taxArticles,
  ...dataResearchArticles,
];

export const researchArticleBySlug = new Map(
  [
    ...researchArticles,
    ...editorialRefreshes,
    ...topicGapGuidesOctober2026,
    ...platformGapGuidesOctober2026,
  ].map((article) => [article.slug, article])
);

export function toBlogCard(article: ResearchArticle, featured = false) {
  return {
    slug: article.slug,
    title: article.title,
    description: article.description,
    category: article.category,
    readTime: article.readTime,
    date: new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${article.publishedDate}T00:00:00Z`)),
    tags: article.tags,
    hub: article.hub,
    lang: article.lang,
    featured,
    image:
      article.image ?? '/blog/international-student-guidance-library-2026.png',
  };
}

export const researchBlogCards = [
  ...platformGapGuidesOctober2026,
  ...topicGapGuidesOctober2026,
  ...researchArticles,
  ...editorialRefreshes,
].map((article, index) => toBlogCard(article, index < 4));

export type { ResearchArticle } from './types';
export { topicGapGuidesOctober2026 } from './topic-gaps';
export { platformGapGuidesOctober2026 } from './platform-gaps';
