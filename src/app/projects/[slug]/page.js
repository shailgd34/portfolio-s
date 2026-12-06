import React from 'react';
import MenoaCaseStudyView from '@/components/menoa/MenoaCaseStudyView';
import { findCaseStudy } from '@/data/caseStudies';
import { findProjectBySlug } from '@/data/portfolioCatalog';

export async function generateMetadata({ params }) {
  const slug = params?.slug ? String(params.slug) : '';
  const catalogProject = findProjectBySlug(slug);
  const study = findCaseStudy(catalogProject?.slug || slug);
  return { title: study?.title || catalogProject?.title || 'Project Showcase' };
}

export default function LegacyProjectSlugPage({ params }) {
  const slug = params?.slug ? String(params.slug) : '';
  return <MenoaCaseStudyView slug={slug} />;
}
