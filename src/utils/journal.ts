import { getCollection, type CollectionEntry } from 'astro:content';

export type JournalEntry = CollectionEntry<'journal'>;
export type SeriesKey = 'jiwa' | 'agentic-factory' | 'craft' | 'notes';

export const SERIES_META: Record<SeriesKey, { label: string; summary: string }> = {
  jiwa: {
    label: 'jiwa',
    summary: 'Design notes, architecture trade-offs, and weekend milestones for an open-source music composition tool.',
  },
  'agentic-factory': {
    label: 'agentic-factory',
    summary: 'Experiments building an independent, open-source agentic software factory.',
  },
  craft: {
    label: 'craft',
    summary: 'Software design, domain modeling, and engineering craft notes.',
  },
  notes: {
    label: 'notes',
    summary: 'Short field notes, paper-sketch debriefs, and working thoughts.',
  },
};

export const ALL_SERIES: SeriesKey[] = ['jiwa', 'agentic-factory', 'craft', 'notes'];

export async function getVisibleJournalEntries(): Promise<JournalEntry[]> {
  const entries = await getCollection('journal', ({ data }) => {
    return import.meta.env.PROD ? data.draft !== true : true;
  });
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function estimateReadingTime(body: string | undefined): string {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}
