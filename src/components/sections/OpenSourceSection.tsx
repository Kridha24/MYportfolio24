"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import {
  OPEN_SOURCE_CONTRIBUTIONS,
  OPEN_SOURCE_SUMMARY,
  PullRequestStatus,
} from "@/data/openSource";
import {
  GitMerge,
  GitPullRequest,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Terminal,
  Github,
  FileCode2,
} from "lucide-react";

type FilterOption = "All" | PullRequestStatus;

export function OpenSourceSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const mergedCount = OPEN_SOURCE_CONTRIBUTIONS.filter(
    (c) => c.status === "Merged"
  ).length;
  const openCount = OPEN_SOURCE_CONTRIBUTIONS.filter(
    (c) => c.status === "Open"
  ).length;

  const filteredContributions =
    activeFilter === "All"
      ? OPEN_SOURCE_CONTRIBUTIONS
      : OPEN_SOURCE_CONTRIBUTIONS.filter((c) => c.status === activeFilter);

  return (
    <section
      id="open-source"
      className="py-20 border-t border-slate-200/80 dark:border-white/8 relative"
      aria-label="Open Source Contributions"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow={OPEN_SOURCE_SUMMARY.eyebrow}
            title={OPEN_SOURCE_SUMMARY.title}
            description={OPEN_SOURCE_SUMMARY.description}
            className="mb-0"
          />

          <a
            href={`https://github.com/${OPEN_SOURCE_SUMMARY.githubHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300/90 dark:border-white/12 bg-white/70 dark:bg-[#121826]/90 text-xs font-mono-tech font-semibold text-slate-800 dark:text-[#f8fafc] hover:border-[#4f7cff] dark:hover:border-[#4f7cff] hover:text-[#4f7cff] transition-colors self-start lg:self-end shrink-0"
          >
            <Github className="w-3.5 h-3.5 text-[#4f7cff]" aria-hidden="true" />
            <span>@{OPEN_SOURCE_SUMMARY.githubHandle} on GitHub</span>
            <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
          </a>
        </div>

        {/* Summary Metrics & Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/70 dark:bg-[#121826]/80 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/25 font-semibold">
              <GitMerge className="w-3.5 h-3.5" aria-hidden="true" />
              {mergedCount} Merged Upstream
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 font-semibold">
              <GitPullRequest className="w-3.5 h-3.5" aria-hidden="true" />
              {openCount} Open PRs (Jenkins CI &amp; Neul Labs)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              100% Test-Verified PRs
            </span>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0b101b] border border-slate-200/80 dark:border-white/8 self-start sm:self-auto"
            role="tablist"
            aria-label="Filter pull requests by status"
          >
            {(
              [
                { label: `All (${OPEN_SOURCE_CONTRIBUTIONS.length})`, value: "All" },
                { label: `Merged (${mergedCount})`, value: "Merged" },
                { label: `Open (${openCount})`, value: "Open" },
              ] as { label: string; value: FilterOption }[]
            ).map((tab) => {
              const isSelected = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech font-semibold transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-[#4f7cff] text-white shadow-xs"
                      : "text-slate-600 dark:text-[#a8b0c0] hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed PR Cards */}
        <div className="space-y-6">
          {filteredContributions.map((pr) => {
            const isMerged = pr.status === "Merged";
            return (
              <article
                key={pr.id}
                className="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/75 dark:bg-[#121826]/90 p-6 sm:p-8 transition-all duration-150 ease-out hover:border-[#4f7cff]/45 hover:-translate-y-0.5 shadow-2xs will-change-transform"
              >
                {/* Top Metadata Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200/80 dark:border-white/8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono-tech font-bold border ${
                        isMerged
                          ? "bg-violet-500/12 text-violet-600 dark:text-violet-300 border-violet-500/30"
                          : "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 border-emerald-500/30"
                      }`}
                    >
                      {isMerged ? (
                        <GitMerge className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <GitPullRequest className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {pr.status}
                    </span>

                    <a
                      href={pr.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono-tech font-bold text-[#2563eb] dark:text-[#67e8f9] hover:underline"
                    >
                      <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{pr.repository}</span>
                    </a>

                    <span className="text-xs font-mono-tech text-slate-500 dark:text-[#a8b0c0]">
                      PR #{pr.prNumber} · {pr.issueRef}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/8 text-[11px] font-mono-tech text-slate-600 dark:text-[#cbd5e1]">
                      <FileCode2 className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                      {pr.diffStats}
                    </span>

                    <Badge variant="cyan" size="sm">
                      {pr.category}
                    </Badge>

                    <a
                      href={pr.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#4f7cff]/10 hover:bg-[#4f7cff]/20 text-[#2563eb] dark:text-[#7ba3ff] border border-[#4f7cff]/25 text-xs font-mono-tech font-semibold transition-colors"
                    >
                      <span>View PR</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* PR Title & Repo Context */}
                <div className="mb-5">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#f5f7fa] tracking-tight">
                    {pr.prTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-[#a8b0c0] mt-1">
                    {pr.repoDescription}
                  </p>
                </div>

                {/* 3-Part Engineering Breakdown: Problem, Solution, Verification */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
                  {/* Problem */}
                  <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-white/8 bg-slate-50/80 dark:bg-[#0b101b]/80 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Root Cause / Problem</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-[#cbd5e1] leading-relaxed">
                      {pr.problem}
                    </p>
                  </div>

                  {/* Implementation / Solution */}
                  <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 dark:border-white/8 bg-slate-50/80 dark:bg-[#0b101b]/80 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider font-bold text-[#2563eb] dark:text-[#5b8cff]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Engineering Solution</span>
                    </div>
                    <ul className="space-y-2">
                      {pr.solution.map((step, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#cbd5e1] leading-relaxed"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#4f7cff] shrink-0 mt-1.5"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Test Verification */}
                  <div className="lg:col-span-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.06] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Verification</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-[#cbd5e1] leading-relaxed">
                      {pr.verification}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/70 dark:border-white/8">
                  <div className="flex flex-wrap gap-1.5">
                    {pr.technologies.map((tech) => (
                      <Badge key={tech} variant="mono" size="sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono-tech text-slate-400 dark:text-slate-500">
                    {pr.dateLabel}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
