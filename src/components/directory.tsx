import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type BillingCycle,
  type CategoryId,
  type VideoTool,
} from "../lib/catalog";
import { PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";
import type { DiscoveredRepo } from "../worker/discovery";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startGoogleSignIn } = useAccount();

  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [pricingFilter, setPricingFilter] = useState<"all" | "commercial" | "freemium" | "oss" | "quote">("all");
  const [sortBy, setSortBy] = useState<"recommended" | "lowest" | "highest" | "name">("recommended");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [query, setQuery] = useState("");
  const [shownLimit, setShownLimit] = useState(24);

  const [creators, setCreators] = useState(5);
  const [channels, setChannels] = useState(2);
  const [hoursMo, setHoursMo] = useState(20);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [presetMsg, setPresetMsg] = useState<string | null>(null);

  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredRepo[]>([]);

  useEffect(() => {
    trackEvent("directory_visit", "/", locale);
    fetch("/api/discovery/items")
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { items?: DiscoveredRepo[] } | null;
        if (d?.items) setDiscovered(d.items);
      })
      .catch(() => {});
  }, [locale]);

  const input = useMemo(() => ({ creators, channels, hoursMo, cycle }), [creators, channels, hoursMo, cycle]);
  const band = useMemo(() => middleRange(input), [input]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = items.filter((it) => it.cat === c).length;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (pricingFilter !== "all" && it.model !== pricingFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.slug} ${it.desc} ${it.cat} ${it.oss?.license || ""} ${it.oss?.repo || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "lowest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (ea === null ? 1e12 : ea) - (eb === null ? 1e12 : eb);
      });
    } else if (sortBy === "highest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (eb === null ? -1 : eb) - (ea === null ? -1 : ea);
      });
    }
    return sorted;
  }, [cat, pricingFilter, query, sortBy, input]);

  const visible = filtered.slice(0, shownLimit);
  const remaining = Math.max(0, filtered.length - visible.length);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 2) return [prev[1], slug];
      trackEvent("compare_added", "/", locale, { slug });
      return [...prev, slug];
    });
  };

  const handleSavePreset = async () => {
    if (!account.loggedIn) {
      setPresetMsg(m.signInRequiredPreset);
      startGoogleSignIn(window.location.href);
      return;
    }
    const label = `${creators}c · ${channels}ch · ${hoursMo}h · ${cycle}`;
    const res = await fetch("/api/presets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ label, creators, channels, hoursMo, cycle }),
    });
    if (res.ok) {
      setPresetMsg(m.ctaSavedPreset);
      trackEvent("budget_saved", "/", locale, { creators, channels, hoursMo, cycle });
      window.setTimeout(() => setPresetMsg(null), 2600);
    }
  };

  const badgeClass = (model: VideoTool["model"]) => {
    if (model === "commercial") return "rb-badge rb-badge-rose";
    if (model === "freemium") return "rb-badge rb-badge-indigo";
    if (model === "oss") return "rb-badge rb-badge-ink";
    return "rb-badge rb-badge-muted";
  };

  const renderRateShort = (it: VideoTool) => {
    if (it.model === "oss") return `${it.oss?.license || "OSS"}`;
    if (!it.rate) return m.unitQuote;
    const base = cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate;
    return `${formatMoney(base)} · ${unitLabel(it.rate.unit, m)}`;
  };

  const renderEst = (it: VideoTool) => {
    const est = estimateMonthly(it, input);
    if (est === null) return "—";
    if (est === 0) return m.freeLabel;
    return `${formatMoney(est)}${m.perMoSuffix}`;
  };

  return (
    <>
      <section className="rb-banner">
        <div className="rb-banner-inner">
          <p className="rb-banner-kicker">{fmt(m.badgeCount, { count: items.length })}</p>
          <h1>{m.heroTitle}</h1>
          <p className="rb-banner-sub">{m.heroSubtitle}</p>
        </div>
      </section>

      <div className="rb-dock-wrap">
        <div className="rb-dock" aria-label={m.estLabel}>
          <label className="rb-field">
            <span className="rb-field-label">{m.creatorsLabel}</span>
            <input
              className="rb-input rb-mono"
              type="number"
              min={1}
              max={5000}
              value={creators}
              onChange={(e) => setCreators(Math.max(1, Math.min(5000, Number(e.target.value) || 1)))}
            />
          </label>
          <label className="rb-field">
            <span className="rb-field-label">{m.channelsLabel}</span>
            <input
              className="rb-input rb-mono"
              type="number"
              min={1}
              max={1000}
              value={channels}
              onChange={(e) => setChannels(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))}
            />
          </label>
          <label className="rb-field">
            <span className="rb-field-label">{m.hoursLabel}</span>
            <input
              className="rb-input rb-mono"
              type="number"
              min={0}
              max={100000}
              value={hoursMo}
              onChange={(e) => setHoursMo(Math.max(0, Math.min(100000, Number(e.target.value) || 0)))}
            />
          </label>
          <div className="rb-field">
            <span className="rb-field-label">{m.cycleLabel}</span>
            <div className="rb-seg" role="group" aria-label={m.cycleLabel}>
              <button type="button" className={cycle === "annual" ? "is-active" : undefined} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
              <button type="button" className={cycle === "monthly" ? "is-active" : undefined} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
            </div>
          </div>
          <div className="rb-dock-out">
            <div>
              <span className="rb-est-label">{m.estLabel} ({fmt(m.estRangeNote, { n: band.sampleCount })})</span>
              <span className="rb-est-value rb-mono">{formatMoney(band.low)} – {formatMoney(band.high)}</span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" className="rb-btn rb-btn-rose" style={{ height: 32, padding: "0 10px", fontSize: 12.5 }} onClick={handleSavePreset}>{presetMsg || m.ctaSavePreset}</button>
              <a
                className="rb-btn rb-btn-secondary"
                style={{ height: 32, padding: "0 10px", fontSize: 12.5 }}
                href={`/api/export/workbook?mode=sample&creators=${creators}&channels=${channels}&hoursMo=${hoursMo}&cycle=${cycle}`}
                onClick={() => trackEvent("sample_download", "/", locale)}
              >
                {m.ctaSample}
              </a>
            </div>
          </div>
        </div>
      </div>

      <main className="rb-main">
        <div className="rb-cat-bar" role="tablist" aria-label="Categories">
          <button type="button" className={`rb-cat-btn${cat === "all" ? " is-active" : ""}`} onClick={() => { setCat("all"); setShownLimit(24); }}>
            <span>{m.catAll}</span>
            <span className="rb-cat-cnt">{catCounts.all}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className={`rb-cat-btn${cat === c ? " is-active" : ""}`} onClick={() => { setCat(c); setShownLimit(24); }}>
              <span>{categoryLabel(c, m)}</span>
              <span className="rb-cat-cnt">{catCounts[c]}</span>
            </button>
          ))}
        </div>

        <div className="rb-toolbar">
          <div className="rb-search-wrap">
            <i className="ri-search-line" aria-hidden="true" />
            <input
              className="rb-search"
              type="search"
              value={query}
              placeholder={m.searchPlaceholder}
              aria-label={m.searchPlaceholder}
              onChange={(e) => { setQuery(e.target.value); setShownLimit(24); }}
            />
          </div>
          <div className="rb-toolbar-right">
            <select className="rb-select" aria-label="Pricing model filter" value={pricingFilter} onChange={(e) => { setPricingFilter(e.target.value as typeof pricingFilter); setShownLimit(24); }}>
              <option value="all">{m.filterAllPricing}</option>
              <option value="commercial">{m.filterVerifiedUsd}</option>
              <option value="freemium">{m.filterFreemium}</option>
              <option value="oss">{m.filterOss}</option>
              <option value="quote">{m.filterQuote}</option>
            </select>
            <select className="rb-select" aria-label="Sort" value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
              <option value="recommended">{m.sortRecommended}</option>
              <option value="lowest">{m.sortLowest}</option>
              <option value="highest">{m.sortHighest}</option>
              <option value="name">{m.sortName}</option>
            </select>
            <div className="rb-view-toggle" role="group" aria-label="View mode">
              <button type="button" className={viewMode === "grid" ? "is-active" : undefined} onClick={() => setViewMode("grid")}>{m.viewGrid}</button>
              <button type="button" className={viewMode === "table" ? "is-active" : undefined} onClick={() => setViewMode("table")}>{m.viewTable}</button>
            </div>
          </div>
        </div>

        <p className="rb-count-line">{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</p>

        {filtered.length === 0 ? (
          <div className="rb-panel" style={{ textAlign: "center", padding: "36px 24px" }}>
            <p style={{ margin: "0 0 12px", color: "var(--rb-ink-muted)" }}>{m.noResults}</p>
            <button type="button" className="rb-btn rb-btn-secondary" onClick={() => { setCat("all"); setPricingFilter("all"); setQuery(""); setShownLimit(24); }}>
              {m.resetFilters}
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="rb-grid">
            {visible.map((it) => (
              <article key={it.slug} className="rb-card">
                <img className="rb-card-thumb" src={previewPath(it.slug)} alt={`${it.name} preview`} loading="lazy" width={400} height={250} />
                <div className="rb-card-body">
                  <div className="rb-card-head">
                    <img className="rb-logo" src={logoPath(it.slug)} alt="" width={20} height={20} loading="lazy" />
                    <a className="rb-card-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <span className={badgeClass(it.model)}>{modelLabel(it.model, m)}</span>
                    <span className="rb-badge rb-badge-muted">{categoryLabel(it.cat, m)}</span>
                  </div>
                  <p className="rb-card-desc">{it.desc}</p>
                  <div className="rb-card-foot">
                    <div>
                      <span className="rb-card-est">{renderEst(it)}</span>
                      <div style={{ fontSize: 11, color: "var(--rb-ink-muted)" }}>{renderRateShort(it)}</div>
                    </div>
                    <div className="rb-card-links">
                      <label className="rb-check-label">
                        <input type="checkbox" checked={compareSlugs.includes(it.slug)} onChange={() => toggleCompare(it.slug)} />
                        <span>{m.btnCompare}</span>
                      </label>
                      <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rb-table-wrap">
            <table className="rb-table">
              <thead>
                <tr>
                  <th>{m.colPlatform}</th>
                  <th>{m.colCategory}</th>
                  <th>{m.colModel}</th>
                  <th>{m.colRate}</th>
                  <th>{m.colEstMo}</th>
                  <th>{m.colAction}</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((it) => (
                  <tr key={it.slug}>
                    <td>
                      <div className="rb-plat-row">
                        <img className="rb-logo" src={logoPath(it.slug)} alt="" width={20} height={20} loading="lazy" />
                        <a href={localizePath(`/tools/${it.slug}`, locale)} style={{ color: "var(--rb-ink)" }}>{it.name}</a>
                      </div>
                    </td>
                    <td>{categoryLabel(it.cat, m)}</td>
                    <td><span className={badgeClass(it.model)}>{modelLabel(it.model, m)}</span></td>
                    <td className="rb-mono">{renderRateShort(it)}</td>
                    <td className="rb-mono" style={{ fontWeight: 600 }}>{renderEst(it)}</td>
                    <td>
                      <div className="rb-card-links">
                        <label className="rb-check-label">
                          <input type="checkbox" checked={compareSlugs.includes(it.slug)} onChange={() => toggleCompare(it.slug)} />
                          <span>{m.btnCompare}</span>
                        </label>
                        <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {remaining > 0 && (
          <div className="rb-load-more">
            <button type="button" className="rb-btn rb-btn-secondary" onClick={() => setShownLimit((n) => n + 24)}>
              {fmt(m.loadMore, { remaining })}
            </button>
          </div>
        )}

        {discovered.length > 0 && (
          <section className="rb-oss-section">
            <div className="rb-section-head">
              <h2>{m.ossSectionTitle}</h2>
              <p>{m.ossSectionSub}</p>
            </div>
            <div className="rb-three-col">
              {discovered.map((repo) => (
                <article key={repo.slug} className="rb-oss-card">
                  <div className="rb-oss-top">
                    <strong>{repo.name}</strong>
                    <span className="rb-badge rb-badge-ink">{repo.license}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--rb-ink-muted)", flex: 1 }}>{repo.description}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "var(--rb-ink-muted)" }}>
                    <span className="rb-mono">{repo.stars.toLocaleString("en-US")} {m.starsLabel}</span>
                    <a href={repo.githubUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>{m.openRepo}</a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <aside className="rb-disclaimer">
          <strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}
        </aside>
      </main>

      {compareSlugs.length > 0 && (
        <div className="rb-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>
          {compareSlugs.length === 2 && (
            <a className="rb-btn rb-btn-rose" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>
              {m.compareBarOpen}
            </a>
          )}
          <button type="button" className="rb-btn rb-btn-secondary" onClick={() => setCompareSlugs([])}>
            {m.compareBarClear}
          </button>
        </div>
      )}
    </>
  );
}
