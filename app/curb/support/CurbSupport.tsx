"use client";

import CopyrightYear from "@/app/components/CopyrightYear";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./curb-support.module.css";
import ArrowUpRight from "../ArrowUpRight";
import {
  CURB_APP_STORE_URL,
  CURB_SUPPORT_EMAIL,
  FAQ_CATEGORIES,
  type FaqCategory,
} from "./faqData";

function matchesQuery(text: string, terms: string[]): boolean {
  const lower = text.toLowerCase();
  return terms.every((term) => lower.includes(term));
}

export default function CurbSupport() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const searchInputRef = useRef<HTMLInputElement>(null);
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const totalQuestionCount = useMemo(
    () => FAQ_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0),
    []
  );

  // Open deep-linked FAQ item when arriving with a hash (e.g. /curb/support#import-car-care)
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const exists = FAQ_CATEGORIES.some((cat) =>
      cat.items.some((item) => item.id === hash)
    );
    if (exists) {
      setOpenIds(new Set([hash]));
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ block: "center" });
      });
    }
  }, []);

  // Press "/" anywhere outside an input to focus the search box
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key !== "/" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const searchMatchedByCategory: FaqCategory[] = useMemo(() => {
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    return FAQ_CATEGORIES.map((cat) => {
      if (terms.length === 0) return cat;
      const items = cat.items.filter((item) => {
        const searchable = [
          cat.title,
          item.question,
          item.summary,
          ...(item.steps ?? []),
          item.note ?? "",
          ...item.keywords,
        ].join(" ");
        return matchesQuery(searchable, terms);
      });
      return { ...cat, items };
    });
  }, [normalizedQuery]);

  const searchMatchedTotal = useMemo(
    () =>
      searchMatchedByCategory.reduce((sum, cat) => sum + cat.items.length, 0),
    [searchMatchedByCategory]
  );

  const filteredCategories: FaqCategory[] = useMemo(
    () =>
      searchMatchedByCategory.filter(
        (cat) =>
          (selectedCategory === "all" || cat.id === selectedCategory) &&
          cat.items.length > 0
      ),
    [searchMatchedByCategory, selectedCategory]
  );

  const visibleIds = useMemo(
    () => filteredCategories.flatMap((cat) => cat.items.map((item) => item.id)),
    [filteredCategories]
  );

  const visibleCount = visibleIds.length;
  const allVisibleOpen =
    visibleCount > 0 && visibleIds.every((id) => openIds.has(id));

  function handleQueryChange(next: string) {
    setQuery(next);
    const trimmed = next.trim().toLowerCase();
    if (!trimmed) return;
    const terms = trimmed.split(/\s+/).filter(Boolean);
    const matchingIds = FAQ_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    ).flatMap((cat) =>
      cat.items
        .filter((item) => {
          const searchable = [
            cat.title,
            item.question,
            item.summary,
            ...(item.steps ?? []),
            item.note ?? "",
            ...item.keywords,
          ].join(" ");
          return matchesQuery(searchable, terms);
        })
        .map((item) => item.id)
    );
    if (matchingIds.length > 0 && matchingIds.length <= 4) {
      setOpenIds(new Set(matchingIds));
    }
  }

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function toggleAllVisible() {
    if (allVisibleOpen) {
      setOpenIds((prev) => {
        const next = new Set(prev);
        for (const id of visibleIds) next.delete(id);
        return next;
      });
    } else {
      setOpenIds((prev) => {
        const next = new Set(prev);
        for (const id of visibleIds) next.add(id);
        return next;
      });
    }
  }

  function resetFilters() {
    setQuery("");
    setSelectedCategory("all");
    searchInputRef.current?.focus();
  }

  function handleAccordionKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentId: string
  ) {
    const index = visibleIds.indexOf(currentId);
    if (index === -1) return;

    let targetIndex: number | null = null;
    if (event.key === "ArrowDown") {
      targetIndex = (index + 1) % visibleIds.length;
    } else if (event.key === "ArrowUp") {
      targetIndex = (index - 1 + visibleIds.length) % visibleIds.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = visibleIds.length - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      const targetId = visibleIds[targetIndex];
      triggerRefs.current.get(targetId)?.focus();
    }
  }

  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Curb navigation">
        <Link href="/curb" className={styles.brand}>
          <Image
            src="/curb-icon-light.png"
            alt=""
            width={34}
            height={34}
            className={styles.iconLight}
          />
          <Image
            src="/curb-icon-dark.png"
            alt=""
            width={34}
            height={34}
            className={styles.iconDark}
          />
          curb
        </Link>
        <div className={styles.navLinks}>
          <Link href="/curb">Overview</Link>
          <Link href="/curb/support" aria-current="page">
            Support
          </Link>
          <Link href="/curb/privacy">Privacy</Link>
        </div>
        <a
          href={CURB_APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.navDownload}
        >
          Get Curb <ArrowUpRight />
        </a>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Curb 3.0 Support</span>
          <h1>
            Help for the
            <br />
            <em>road ahead.</em>
          </h1>
          <p className={styles.heroLead}>
            Step-by-step answers for getting started, tracking your vehicles,
            and using Curb across iPhone, iPad, Mac, and Apple Watch.
            <br /><br />
            <strong>Version note:</strong> Some instructions on this page apply to the upcoming Curb 3.0 update and may differ from version 2.0.1, currently on the App Store.
          </p>

          <div className={styles.searchWrap} role="search">
            <span className={styles.searchIcon} aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </span>
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && query) {
                  e.preventDefault();
                  setQuery("");
                }
              }}
              placeholder="Search questions (e.g. Car Care, iCloud, EV, widgets)..."
              aria-label="Search Curb support questions"
              className={styles.searchInput}
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  searchInputRef.current?.focus();
                }}
                className={styles.clearBtn}
                aria-label="Clear search"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            ) : (
              <kbd className={styles.searchShortcut} aria-hidden="true">
                /
              </kbd>
            )}
          </div>

          <p className={styles.searchStatus} aria-live="polite">
            {normalizedQuery
              ? visibleCount === 0
                ? `No matching questions for “${query.trim()}”.`
                : `Showing ${visibleCount} ${
                    visibleCount === 1 ? "answer" : "answers"
                  } for “${query.trim()}”.`
              : `${totalQuestionCount} answers across ${FAQ_CATEGORIES.length} topics`}
          </p>
        </div>
      </header>

      <div className={styles.controlsBar}>
        <div
          className={styles.categoryPills}
          role="group"
          aria-label="Filter questions by category"
        >
          <button
            type="button"
            className={styles.categoryPill}
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
          >
            All{" "}
            <span className={styles.pillCount}>
              {normalizedQuery ? searchMatchedTotal : totalQuestionCount}
            </span>
          </button>
          {searchMatchedByCategory.map((category) => (
            <button
              key={category.id}
              type="button"
              className={styles.categoryPill}
              aria-pressed={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.title}{" "}
              <span className={styles.pillCount}>{category.items.length}</span>
            </button>
          ))}
        </div>

        {visibleCount > 0 && (
          <button
            type="button"
            className={styles.expandAllBtn}
            onClick={toggleAllVisible}
          >
            {allVisibleOpen ? "Collapse all" : "Expand all"}
          </button>
        )}
      </div>

      <div className={styles.faqContainer}>
        {filteredCategories.length === 0 ? (
          <section className={styles.emptyState} aria-label="No search results">
            <h2>No answers matched your search.</h2>
            <p>
              Try a broader keyword like “iCloud”, “widgets”, “backup”, or
              “reminders”—or reach out directly and I’ll help you out.
            </p>
            <div className={styles.emptyActions}>
              <button
                type="button"
                onClick={resetFilters}
                className={styles.secondaryBtn}
              >
                Clear search &amp; filters
              </button>
              <a
                href={`mailto:${CURB_SUPPORT_EMAIL}?subject=Curb%203.0%20Support`}
                className={styles.primary}
              >
                Email Support <ArrowUpRight />
              </a>
            </div>
          </section>
        ) : (
          filteredCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className={styles.categorySection}
              aria-labelledby={`heading-${category.id}`}
            >
              <div className={styles.categoryHeader}>
                <div className={styles.categoryTitleGroup}>
                  <h2 id={`heading-${category.id}`}>{category.title}</h2>
                  <p>{category.description}</p>
                </div>
                <span className={styles.categoryCount}>
                  {category.items.length}{" "}
                  {category.items.length === 1 ? "question" : "questions"}
                </span>
              </div>

              <div className={styles.accordionList}>
                {category.items.map((item) => {
                  const isOpen = openIds.has(item.id);
                  const buttonId = `faq-trigger-${item.id}`;
                  const panelId = `faq-panel-${item.id}`;

                  return (
                    <article
                      key={item.id}
                      id={item.id}
                      className={styles.accordionItem}
                      data-open={isOpen}
                    >
                      <h3 className={styles.accordionHeading}>
                        <button
                          ref={(node) => {
                            if (node) {
                              triggerRefs.current.set(item.id, node);
                            } else {
                              triggerRefs.current.delete(item.id);
                            }
                          }}
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className={styles.accordionTrigger}
                          onClick={() => toggleItem(item.id)}
                          onKeyDown={(e) => handleAccordionKeyDown(e, item.id)}
                        >
                          <span className={styles.questionText}>
                            {item.question}
                          </span>
                          <span className={styles.chevron} aria-hidden="true">
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                        className={styles.accordionPanel}
                      >
                        <div className={styles.answerBody}>
                          <p className={styles.answerSummary}>{item.summary}</p>
                          {item.steps && item.steps.length > 0 && (
                            <ol className={styles.answerSteps}>
                              {item.steps.map((step, idx) => (
                                <li key={idx}>{step}</li>
                              ))}
                            </ol>
                          )}
                          {item.note && (
                            <p className={styles.answerNote}>{item.note}</p>
                          )}
                          {item.links && item.links.length > 0 && (
                            <div className={styles.answerLinks}>
                              {item.links.map((link) =>
                                link.external ? (
                                  <a
                                    key={link.href}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.answerLink}
                                  >
                                    {link.label}{" "}
                                    <ArrowUpRight />
                                  </a>
                                ) : link.href.startsWith("mailto:") ? (
                                  <a
                                    key={link.href}
                                    href={link.href}
                                    className={styles.answerLink}
                                  >
                                    {link.label}{" "}
                                    <ArrowUpRight />
                                  </a>
                                ) : (
                                  <Link
                                    key={link.href}
                                    href={link.href}
                                    className={styles.answerLink}
                                  >
                                    {link.label}{" "}
                                    <ArrowUpRight />
                                  </Link>
                                )
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>

      <section
        id="contact"
        className={styles.contactBand}
        aria-labelledby="contact-heading"
      >
        <div className={styles.contactInner}>
          <div className={styles.contactCopy}>
            <h2 id="contact-heading">
              Still need
              <br />
              <em>a hand?</em>
            </h2>
            <p>
              Curb is built and maintained independently. If you ran into a bug,
              have a question that isn’t covered above, or want to suggest a
              feature, send an email anytime.
            </p>
            <div className={styles.contactActions}>
              <a
                href={`mailto:${CURB_SUPPORT_EMAIL}?subject=Curb%203.0%20Support`}
                className={styles.primary}
              >
                Email {CURB_SUPPORT_EMAIL} <ArrowUpRight />
              </a>
              <a
                href={CURB_APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                App Store <ArrowUpRight />
              </a>
            </div>
            <div className={styles.resourceLinks}>
              <Link href="/curb/privacy">Privacy Policy <ArrowUpRight /></Link>
              <Link href="/curb">Back to Curb Overview</Link>
            </div>
          </div>

          <aside className={styles.checklistCard} aria-label="Helpful details for bug reports">
            <h3>When reporting an issue</h3>
            <p className={styles.checklistIntro}>
              Including a few quick details helps reproduce and fix problems
              faster:
            </p>
            <ul className={styles.checklist}>
              <li>
                <span className={styles.checkDot} aria-hidden="true" />
                <span>
                  <strong>Device model</strong> — e.g., iPhone 16 Pro, iPad Air,
                  MacBook Pro, or Apple Watch.
                </span>
              </li>
              <li>
                <span className={styles.checkDot} aria-hidden="true" />
                <span>
                  <strong>OS version</strong> — e.g., iOS 26.5, iPadOS 26, or
                  macOS 26.
                </span>
              </li>
              <li>
                <span className={styles.checkDot} aria-hidden="true" />
                <span>
                  <strong>Curb version</strong> — found in the app under{" "}
                  <strong>••• → Settings → About → Version</strong>.
                </span>
              </li>
              <li>
                <span className={styles.checkDot} aria-hidden="true" />
                <span>
                  <strong>Steps &amp; screenshots</strong> — what you tapped and
                  what happened instead.
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/">© <CopyrightYear /> Carson Smith</Link>
        <div className={styles.footerLinks}>
          <Link href="/curb">Overview</Link>
          <Link href="/curb/privacy">Privacy</Link>
          <a
            href={CURB_APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            App Store <ArrowUpRight />
          </a>
          <a href={`mailto:${CURB_SUPPORT_EMAIL}`}>Get in touch <ArrowUpRight /></a>
        </div>
      </footer>
    </main>
  );
}
