'use client';

import React from 'react';
import {
  MvLoader,
  MvPageTrans,
  MvHeader,
  MvHero,
  MvIntro,
  MvWork,
  MvServices,
  MvProcess,
  MvKit,
  MvCredits,
  MvPress,
  MvLab,
  MvNotes,
  MvContact,
  MvCta,
  MvFooter,
  siteData,
  topHomeProjects,
  allProjects,
} from '@/components/voss';

export default function LegacyVossHomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#141210',
        color: '#F1ECE4',
        position: 'relative',
      }}
    >
      <MvLoader
        enabled={false}
        once={true}
        slate="Portfolio Archive · Legacy Studio Edition · Sheelash Singh Bhadoriya"
      />
      <MvPageTrans enabled={false} />
      <MvHeader
        links="New Portfolio:/, Voss Home:/voss, Voss Work:/voss/work, Graphics:/graphics, Resume:/resume"
        ctaLabel="Back to New Site"
        ctaLink="/"
        avail={siteData.avail}
      />

      <MvHero
        nameText={siteData.heroDisplayName}
        roleLine="Product Designer | UI/UX & Design Systems"
        statement={siteData.statement}
        primary="Explore Voss Work"
        primaryLink="/voss/work"
        secondary="Back to New Portfolio"
        secondaryLink="/"
        portrait="/profile.webp"
        showNav={false}
      />

      <MvIntro />

      <section id="work">
        <MvWork
          heading="Selected *work*,|2020 – 2026."
          sheetLabel="Contact sheet · Roll 01"
          allLabel={`All ${allProjects.length} projects`}
          allLink="/voss/work"
          ctaLabel={`All ${allProjects.length} projects`}
          ctaLink="/voss/work"
          projects={topHomeProjects}
        />
      </section>

      <section id="services">
        <MvServices
          heading="What I *build*,|how I help."
          ctaLabel="All services"
          ctaLink="/services"
        />
      </section>

      <section id="process">
        <MvProcess />
      </section>

      <MvKit />
      <MvCredits />
      <MvPress />

      <section id="lab">
        <MvLab
          heading="Outtakes &|*experiments*."
          allLabel="All experiments"
          allLink="/lab"
        />
      </section>

      <section id="notes">
        <MvNotes
          heading="Notes from|the *studio*."
          allLabel="All notes"
          allLink="/writing"
        />
      </section>

      <section id="contact">
        <MvContact />
      </section>

      <MvCta />
      <MvFooter />
    </main>
  );
}
