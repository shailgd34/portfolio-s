import React from 'react';
import MenoaCaseStudyView from '@/components/menoa/MenoaCaseStudyView';
import { findCaseStudy } from '@/data/caseStudies';
import { findProjectBySlug } from '@/data/portfolioCatalog';

export async function generateMetadata({ params }) {
  const slug = params?.slug ? String(params.slug) : '';
  const catalogProject = findProjectBySlug(slug);
  const study = findCaseStudy(catalogProject?.slug || slug);

  const title = study?.title || catalogProject?.title || 'Case Study';
  const description =
    study?.subtitle ||
    catalogProject?.shortDescription ||
    'Product design case study by Sheelash Singh Bhadoriya.';
  const image = study?.heroImage || catalogProject?.heroImage || catalogProject?.coverImage;

  return {
    title,
    description,
    openGraph: {
      title: `${title} — Sheelash Singh Bhadoriya`,
      description,
      images: image ? [{ url: image }] : [],
    },
  };
}

export default function WorkDetailPage({ params }) {
  const slug = params?.slug ? String(params.slug) : '';
  return <MenoaCaseStudyView slug={slug} />;
}
