// /app/page.tsx
"use client";

import React from "react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 dark:from-primary/20 dark:via-secondary/20 dark:to-accent/20">
        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full bg-primary/20 px-4 py-2 text-sm font-medium text-primary dark:bg-primary/50 dark:text-white">
                🌱 Rooted in Cascadia Bioregion
              </div>
              <h1 className="text-5xl font-bold leading-tight lg:text-6xl">
                Flourish Commons
              </h1>
              <p className="mt-4 text-xl text-secondary lg:text-2xl dark:text-accent">
                Tools for regenerative healing — co-created with practitioners
              </p>
              <p className="mt-6 max-w-2xl text-lg text-muted dark:text-fg">
                FlourishCommons is a professional network where practitioners
                co-create digital tools and community circles to nurture collective
                healing and regenerative growth.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#join"
                  className="rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white shadow-xl hover:brightness-110 transition-all"
                >
                  Join the Seed Group
                </a>
                <a
                  href="#story"
                  className="rounded-lg border-2 border-primary px-8 py-4 text-lg font-medium text-primary hover:bg-primary/10 transition-all"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/flourish-commons.png"
                alt="Flourish Commons interface"
                width={600}
                height={400}
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Flourish Commons */}
      <section id="story" className="bg-bg py-20 dark:bg-primary/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 text-center">
          <h2 className="text-4xl font-bold text-fg lg:text-5xl dark:text-white">
            Why Flourish Commons
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-medium italic text-muted dark:text-accent">
            "Healing starts with collaboration, shared wisdom, and regenerative practices."
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-xl text-muted dark:text-fg">
            We co-create digital tools, community circles, and networks for practitioners
            who want to scale their impact while nurturing collective well-being.
          </p>
        </div>
      </section>

      {/* Regenerative Vision */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 text-center">
          <h2 className="text-4xl font-bold text-fg lg:text-5xl dark:text-white">
            Our Regenerative Vision
          </h2>
          <p className="mx-auto mt-6 max-w-4xl text-xl text-muted dark:text-fg">
            This isn’t about apps — it’s about rewiring how humanity heals, grows, and evolves together.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-20 dark:from-primary/20 dark:to-accent/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <h2 className="text-4xl font-bold text-fg text-center lg:text-5xl dark:text-white">
            Benefits for Practitioners
          </h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <BenefitCard
              color="green"
              title="Scale Your Impact"
              points={[
                "Transform 1:1 frameworks into digital tools",
                "Support clients between sessions",
                "Shared revenue stream",
              ]}
            />
            <BenefitCard
              color="purple"
              title="Professional Growth"
              points={[
                "Co-create tools aligned with your vision",
                "Offer unique digital experiences",
              ]}
            />
            <BenefitCard
              color="blue"
              title="Enhanced Practice"
              points={[
                "Trauma-informed, sensitive design",
                "Technology aligned with healing values",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section id="join" className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Join the Flourish Commons Seed Group
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-green-100">
            Collaborate with practitioners to co-create digital tools and community circles.
          </p>
          <a
            href="mailto:flourishlifetech@gmail.com"
            className="mt-8 inline-block rounded-lg bg-green-800 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:brightness-110 transition-all"
          >
            Join Now
          </a>
        </div>
      </section>
    </div>
  );
}

/* --- BenefitCard Component --- */
interface BenefitCardProps {
  color: string;
  title: string;
  points: string[];
}

const BenefitCard = ({ color, title, points }: BenefitCardProps) => (
  <div className="rounded-2xl border border-gray-100 bg-bg p-8 shadow-lg dark:border-gray-600 dark:bg-primary/20">
    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-${color}-100 dark:bg-${color}-900/50`}>
      <svg className={`h-6 w-6 text-${color}-600 dark:text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <h3 className="mb-4 text-xl font-semibold text-fg dark:text-white">{title}</h3>
    <ul className="space-y-3 text-muted dark:text-fg">
      {points.map((point, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <div className={`mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-${color}-500`}></div>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  </div>
);
