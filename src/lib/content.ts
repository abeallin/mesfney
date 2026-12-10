import { cache } from 'react';
import { client, imageUrl } from '@/sanity/client';
import { projects as localProjects } from '@/data/projects';
import { financialRecords as localSpending } from '@/data/financials';
import { teamMembers as localTeam } from '@/data/team';
import type { FinancialRecord, Project, TeamMember, TeamRole } from '@/types';

// Projects, money spent and team come from Sanity (https://mesfiney.sanity.studio).
// Each kind falls back to its file in src/data until it has at least one entry in
// Sanity, so the site never goes blank. Imported entries keep the file's ids, so a
// mix of the two still links spending to projects.
//
// Pages that use these set `export const revalidate = 300`: edits show within 5 minutes.
// Errors are not caught: a failed build keeps the last deploy, a failed refresh the last page.

type SanityImage = { asset?: { _ref: string }; hotspot?: unknown; crop?: unknown };

interface SanityProject {
  _id: string;
  title: string;
  titleTi?: string;
  yearStart: number;
  yearEnd?: number;
  partner?: string;
  partnerTi?: string;
  achievement: string;
  achievementTi?: string;
  description?: string;
  descriptionTi?: string;
  featured?: boolean;
  thankYouLetters?: { _key: string; title: string; titleTi?: string; image?: SanityImage; pdfUrl?: string }[];
}

interface SanitySpending {
  _id: string;
  period: string;
  periodTi?: string;
  year: number;
  amountSpent: number;
  amountRaised?: number;
  notes: string;
  notesTi?: string;
  projectId?: string;
}

interface SanityTeamMember {
  _id: string;
  name: string;
  nameTi?: string;
  role: TeamRole;
  title?: string;
  titleTi?: string;
  isFounder?: boolean;
  isCurrent?: boolean;
  photo?: SanityImage;
  order: number;
}

const fetchProjects = cache(async (): Promise<Omit<Project, 'amountSpent'>[]> => {
  const docs = client
    ? await client.fetch<SanityProject[]>(`*[_type == "project" && defined(title)]{
        _id, title, titleTi, yearStart, yearEnd, partner, partnerTi, achievement, achievementTi,
        description, descriptionTi, featured,
        thankYouLetters[]{ _key, title, titleTi, image, "pdfUrl": pdf.asset->url }
      }`)
    : [];
  if (docs.length === 0) return localProjects;
  return docs.map((p) => ({
    id: p._id,
    title: p.title,
    titleTi: p.titleTi,
    yearStart: p.yearStart,
    yearEnd: p.yearEnd,
    partner: p.partner,
    partnerTi: p.partnerTi,
    achievement: p.achievement,
    achievementTi: p.achievementTi,
    description: p.description,
    descriptionTi: p.descriptionTi,
    featured: p.featured ?? false,
    thankYouLetters: (p.thankYouLetters ?? [])
      .filter((l) => l.image?.asset)
      .map((l) => ({
        url: imageUrl(l.image!, 1200) ?? '',
        pdfUrl: l.pdfUrl,
        title: l.title,
        titleTi: l.titleTi,
        type: 'image' as const,
      })),
  }));
});

export const getSpending = cache(async (): Promise<FinancialRecord[]> => {
  const docs = client
    ? await client.fetch<SanitySpending[]>(`*[_type == "spending" && defined(amountSpent)]{
        _id, period, periodTi, year, amountSpent, amountRaised, notes, notesTi,
        "projectId": project._ref
      }`)
    : [];
  const records: FinancialRecord[] =
    docs.length === 0
      ? localSpending
      : docs.map((s) => ({
          id: s._id,
          period: s.period,
          periodTi: s.periodTi,
          yearStart: s.year,
          amountSpent: s.amountSpent,
          amountRaised: s.amountRaised,
          notes: s.notes,
          notesTi: s.notesTi,
          projectId: s.projectId,
        }));
  return [...records].sort((a, b) => a.yearStart - b.yearStart);
});

/** Total raised and spent since 2010: the sum of every "Money spent" entry, in pence-safe maths. */
export async function getTotalSpent() {
  const pence = (await getSpending()).reduce((sum, r) => sum + Math.round(r.amountSpent * 100), 0);
  return pence / 100;
}

/** Projects oldest first, each with the money spent on it added up from the spending entries. */
export const getProjects = cache(async (): Promise<Project[]> => {
  const [projects, spending] = await Promise.all([fetchProjects(), getSpending()]);
  const spentPence = new Map<string, number>();
  for (const r of spending) {
    if (r.projectId) {
      spentPence.set(r.projectId, (spentPence.get(r.projectId) ?? 0) + Math.round(r.amountSpent * 100));
    }
  }
  return projects
    .map((p) => {
      const pence = spentPence.get(p.id);
      return { ...p, amountSpent: pence ? pence / 100 : undefined };
    })
    .sort((a, b) => a.yearStart - b.yearStart);
});

export const getTeam = cache(async (): Promise<TeamMember[]> => {
  const docs = client
    ? await client.fetch<SanityTeamMember[]>(`*[_type == "teamMember" && defined(name)]{
        _id, name, nameTi, role, title, titleTi, isFounder, isCurrent, photo, order
      }`)
    : [];
  const members: TeamMember[] =
    docs.length === 0
      ? localTeam
      : docs.map((m) => ({
          id: m._id,
          name: m.name,
          nameTi: m.nameTi,
          role: m.role,
          title: m.title,
          titleTi: m.titleTi,
          isFounder: m.isFounder ?? false,
          isCurrent: m.isCurrent ?? true,
          photo: m.photo?.asset ? imageUrl(m.photo, 240, 240) : undefined,
          order: m.order,
        }));
  return members.filter((m) => m.isCurrent).sort((a, b) => a.order - b.order);
});
