import { getCollection, type CollectionEntry } from 'astro:content';

export type JournalEntry = CollectionEntry<'journal'>;

export interface SeriesSummary {
  slug: string;
  count: number;
  latestDate: Date;
}

export async function getVisibleJournalEntries(): Promise<JournalEntry[]> {
  const entries = await getCollection('journal', ({ data }) => {
    return import.meta.env.PROD ? data.draft !== true : true;
  });
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getActiveSeries(entries: JournalEntry[]): SeriesSummary[] {
  const map = new Map<string, SeriesSummary>();

  for (const entry of entries) {
    const slug = entry.data.series;
    if (!slug) continue;

    const existing = map.get(slug);
    if (!existing) {
      map.set(slug, { slug, count: 1, latestDate: entry.data.pubDate });
      continue;
    }

    existing.count += 1;
    if (entry.data.pubDate.valueOf() > existing.latestDate.valueOf()) {
      existing.latestDate = entry.data.pubDate;
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    const dateDiff = b.latestDate.valueOf() - a.latestDate.valueOf();
    return dateDiff !== 0 ? dateDiff : a.slug.localeCompare(b.slug);
  });
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function estimateReadingTime(body: string | undefined): string {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}
