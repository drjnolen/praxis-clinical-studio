import { useEffect, useMemo, useRef, useState, type JSX } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  Leaf,
  Pill,
  Search,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import type { AgeBand } from '../types/curriculum';
import type {
  HolisticDomain,
  MedClass,
  MedicationEntry,
  PrescriberTemplate,
} from '../types/reference';

export interface ReferenceViewProps {
  medications: MedicationEntry[];
  prescriberTemplates: PrescriberTemplate[];
  holisticDomains: HolisticDomain[];
  ageLens: AgeBand | 'all';
}

type ReferenceTab = 'meds' | 'holistic' | 'scripts';

const MED_CLASSES: readonly MedClass[] = [
  'SSRI',
  'SNRI',
  'Stimulant',
  'Non-Stimulant ADHD',
  'Atypical Antipsychotic',
  'Mood Stabilizer',
  'Anxiolytic & Sleep',
];

const DEV_BANDS: ReadonlyArray<{
  ageBand: AgeBand;
  field: 'child' | 'adolescent' | 'youngAdult';
  label: string;
}> = [
  { ageBand: 'child', field: 'child', label: 'Child (6–11)' },
  { ageBand: 'adolescent', field: 'adolescent', label: 'Adolescent (12–17)' },
  { ageBand: 'young_adult', field: 'youngAdult', label: 'Young Adult (18–26)' },
];

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy selection fallback
    }
  }
  if (typeof document === 'undefined') {
    return false;
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ReferenceView({
  medications,
  prescriberTemplates,
  holisticDomains,
  ageLens,
}: ReferenceViewProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<ReferenceTab>('meds');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<MedClass | 'all'>('all');
  const [expandedMedId, setExpandedMedId] = useState<string | null>(
    medications[0]?.id ?? null
  );
  const [expandedHolisticId, setExpandedHolisticId] = useState<string | null>(
    holisticDomains[0]?.id ?? null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: string, text: string): Promise<void> => {
    const ok = await copyTextToClipboard(text);
    if (!ok) {
      return;
    }
    setCopiedId(id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
      copyTimerRef.current = null;
    }, 2200);
  };

  const filteredMedications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return medications.filter((med) => {
      if (selectedClass !== 'all' && med.medClass !== selectedClass) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        med.genericName,
        ...med.brandExamples,
        med.medClass,
        ...med.primaryTargets,
        ...med.commonSideEffects,
        ...med.redFlagsUrgent,
        med.mechanismBrief,
        med.youthFdaContext,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [medications, searchQuery, selectedClass]);

  const classCounts = useMemo(() => {
    const counts = new Map<MedClass, number>();
    for (const med of medications) {
      counts.set(med.medClass, (counts.get(med.medClass) ?? 0) + 1);
    }
    return counts;
  }, [medications]);

  const activeLensLabel =
    ageLens === 'child'
      ? 'Child (6–11)'
      : ageLens === 'adolescent'
        ? 'Adolescent (12–17)'
        : ageLens === 'young_adult'
          ? 'Young Adult (18–26)'
          : null;

  return (
    <div className="stack-md anim-fade-up">
      <section className="stack-xs">
        <span className="eyebrow">Chairside Clinical Desk Reference</span>
        <h1 className="h1">Reference Suite</h1>
        <p className="muted">
          Evidence-based psychopharmacology monitoring, holistic screening protocols, and
          ROI-ready prescriber bridge templates.
        </p>
      </section>

      <div className="segmented-tabs" role="tablist" aria-label="Reference sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'meds'}
          className={`segmented-tab${activeTab === 'meds' ? ' is-active' : ''}`}
          style={{ lineHeight: 1.2 }}
          onClick={() => setActiveTab('meds')}
        >
          Med Matrix
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'holistic'}
          className={`segmented-tab${activeTab === 'holistic' ? ' is-active' : ''}`}
          style={{ lineHeight: 1.2 }}
          onClick={() => setActiveTab('holistic')}
        >
          Holistic Guide
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'scripts'}
          className={`segmented-tab${activeTab === 'scripts' ? ' is-active' : ''}`}
          style={{ lineHeight: 1.2 }}
          onClick={() => setActiveTab('scripts')}
        >
          Prescriber Scripts
        </button>
      </div>

      {/* =====================================================================
          TAB 1: MEDICATION MATRIX
         ===================================================================== */}
      {activeTab === 'meds' ? (
        <section
          className="stack-md"
          data-accent="ocean"
          aria-label="Medication monitoring matrix"
        >
          <div className="safeguard-box row" role="note" style={{ alignItems: 'flex-start' }}>
            <Stethoscope
              size={18}
              aria-hidden="true"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <span>
              Non-prescribing clinical monitoring reference — always coordinate dosing
              changes with the prescribing clinician.
            </span>
          </div>

          <div className="stack-sm">
            <label className="med-search-bar" aria-label="Search medications">
              <Search
                size={18}
                aria-hidden="true"
                style={{ color: 'var(--ink-muted)', flexShrink: 0 }}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search generic, brand, target, side effect, or red flag…"
                aria-label="Search medications by name, class, target, side effect, or red flag"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 34, height: 34 }}
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={16} />
                </button>
              ) : null}
            </label>

            <div
              className="med-class-pills"
              role="group"
              aria-label="Filter by medication class"
            >
              <button
                type="button"
                className={`med-class-pill${selectedClass === 'all' ? ' is-active' : ''}`}
                aria-pressed={selectedClass === 'all'}
                onClick={() => setSelectedClass('all')}
              >
                All ({medications.length})
              </button>
              {MED_CLASSES.map((medClass) => (
                <button
                  key={medClass}
                  type="button"
                  className={`med-class-pill${selectedClass === medClass ? ' is-active' : ''}`}
                  aria-pressed={selectedClass === medClass}
                  onClick={() => setSelectedClass(medClass)}
                >
                  {medClass} ({classCounts.get(medClass) ?? 0})
                </button>
              ))}
            </div>

            <div className="row-between">
              <span className="subtle-text mono">
                Showing {filteredMedications.length} of {medications.length} medications
              </span>
              {searchQuery || selectedClass !== 'all' ? (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedClass('all');
                  }}
                >
                  Reset filters
                </button>
              ) : activeLensLabel ? (
                <span className="badge">Lens: {activeLensLabel}</span>
              ) : null}
            </div>
          </div>

          {filteredMedications.length === 0 ? (
            <div className="empty-state">
              <Pill size={28} aria-hidden="true" />
              <div className="stack-xs">
                <h3 className="h4">No medications match your filter</h3>
                <p className="muted">
                  Try clearing the class filter or searching by generic name, symptom target,
                  or red-flag cue (e.g., &ldquo;akathisia&rdquo;, &ldquo;OCD&rdquo;,
                  &ldquo;rebound&rdquo;).
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedClass('all');
                }}
              >
                Show all {medications.length} medications
              </button>
            </div>
          ) : (
            <div className="stack-sm">
              {filteredMedications.map((med) => {
                const isExpanded = expandedMedId === med.id;
                const copyKey = `med-${med.id}`;
                const isCopied = copiedId === copyKey;

                return (
                  <article key={med.id} className="med-card">
                    <button
                      type="button"
                      className="med-card-header"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedMedId((prev) => (prev === med.id ? null : med.id))
                      }
                    >
                      <div className="stack-xs" style={{ minWidth: 0, flex: '1 1 auto' }}>
                        <div className="row-wrap" style={{ gap: 6 }}>
                          <h2 className="h4">{med.genericName}</h2>
                          <span className="badge">{med.medClass}</span>
                        </div>
                        <span className="subtle-text">
                          {med.brandExamples.join(', ')}
                        </span>
                        <div className="row-wrap" style={{ gap: 5, marginTop: 2 }}>
                          {med.primaryTargets.slice(0, 3).map((target) => (
                            <span key={target} className="tag">
                              {target}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        style={{
                          color: 'var(--ink-secondary)',
                          marginTop: 2,
                          flexShrink: 0,
                        }}
                      >
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </span>
                    </button>

                    {isExpanded ? (
                      <div className="med-card-body">
                        <div className="stack-sm">
                          <div className="stack-xs">
                            <span className="eyebrow">Youth FDA Context</span>
                            <p style={{ fontSize: 'var(--text-sm)' }}>
                              {med.youthFdaContext}
                            </p>
                          </div>

                          <div className="stack-xs">
                            <span className="eyebrow">Brief Mechanism</span>
                            <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                              {med.mechanismBrief}
                            </p>
                          </div>
                        </div>

                        <div className="stack-xs">
                          <span className="eyebrow">Onset &amp; Monitoring Timeline</span>
                          <div className="med-timeline-grid">
                            <div className="med-timeline-cell">
                              <strong>Days 1–14 · Early</strong>
                              <span>{med.onsetTimeline.early}</span>
                            </div>
                            <div className="med-timeline-cell">
                              <strong>Weeks 3–8 · Therapeutic</strong>
                              <span>{med.onsetTimeline.therapeutic}</span>
                            </div>
                            <div className="med-timeline-cell">
                              <strong>Weeks 8–12+ · Full Effect</strong>
                              <span>{med.onsetTimeline.fullEffect}</span>
                            </div>
                          </div>
                        </div>

                        <div className="stack-sm">
                          <div className="stack-xs">
                            <span className="eyebrow">Anticipated Improvements</span>
                            <ul className="concept-bullets">
                              {med.anticipatedImprovements.map((item) => (
                                <li key={item} style={{ fontSize: 'var(--text-sm)' }}>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="stack-xs">
                            <span className="eyebrow">Common Side Effects</span>
                            <ul className="concept-bullets">
                              {med.commonSideEffects.map((item) => (
                                <li key={item} style={{ fontSize: 'var(--text-sm)' }}>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="red-flag-box" role="alert">
                          <div className="row" style={{ gap: 7 }}>
                            <AlertTriangle size={17} aria-hidden="true" style={{ flexShrink: 0 }} />
                            <strong style={{ fontSize: 'var(--text-sm)' }}>
                              Urgent Red Flags — Same-Day Prescriber/Medical Escalation
                            </strong>
                          </div>
                          <ul
                            className="stack-xs"
                            style={{ paddingLeft: 18, listStyle: 'disc' }}
                          >
                            {med.redFlagsUrgent.map((flag) => (
                              <li key={flag} style={{ lineHeight: 'var(--leading-snug)' }}>
                                {flag}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="stack-xs">
                          <span className="eyebrow row" style={{ gap: 6 }}>
                            <Sparkles size={13} aria-hidden="true" />
                            <span>Therapy Interaction Pearls</span>
                          </span>
                          <ul className="concept-bullets">
                            {med.therapyInteractionPearls.map((pearl) => (
                              <li key={pearl} style={{ fontSize: 'var(--text-sm)' }}>
                                {pearl}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="stack-xs">
                          <div className="row-between">
                            <span className="eyebrow">Developmental Notes</span>
                            {activeLensLabel ? (
                              <span className="subtle-text">
                                Highlighting {activeLensLabel}
                              </span>
                            ) : null}
                          </div>
                          <div className="stack-xs">
                            {DEV_BANDS.map(({ ageBand, field, label }) => {
                              const isHighlighted = ageLens === ageBand;
                              return (
                                <div
                                  key={ageBand}
                                  className="dev-tab-panel"
                                  style={
                                    isHighlighted
                                      ? {
                                          borderColor: 'var(--accent-ocean)',
                                          backgroundColor: 'var(--accent-ocean-soft)',
                                          borderWidth: 1.5,
                                        }
                                      : undefined
                                  }
                                >
                                  <div
                                    className="row-between"
                                    style={{ marginBottom: 4 }}
                                  >
                                    <strong
                                      style={{
                                        fontSize: 'var(--text-xs)',
                                        color: isHighlighted
                                          ? 'var(--accent-ocean-ink)'
                                          : 'var(--ink-secondary)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                      }}
                                    >
                                      {label}
                                    </strong>
                                    {isHighlighted ? (
                                      <span className="badge">Active Lens</span>
                                    ) : null}
                                  </div>
                                  <p>{med.developmentalNotes[field]}</p>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="prescriber-script-box">
                          <div className="row-between">
                            <span className="eyebrow" style={{ color: 'var(--accent-ocean-ink)' }}>
                              Prescriber Bridge Note
                            </span>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => void handleCopy(copyKey, med.prescriberBridgeScript)}
                            >
                              {isCopied ? (
                                <>
                                  <Check size={15} aria-hidden="true" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={15} aria-hidden="true" />
                                  <span>Copy Bridge Note</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p className="prescriber-script-text">{med.prescriberBridgeScript}</p>
                        </div>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : null}

      {/* =====================================================================
          TAB 2: HOLISTIC GUIDE
         ===================================================================== */}
      {activeTab === 'holistic' ? (
        <section
          className="stack-md"
          data-accent="moss"
          aria-label="Holistic foundations guide"
        >
          <div className="row-between">
            <span className="subtle-text mono">
              {holisticDomains.length} evidence-based clinical domains
            </span>
            {activeLensLabel ? (
              <span className="badge">Lens: {activeLensLabel}</span>
            ) : null}
          </div>

          <div className="stack-sm">
            {holisticDomains.map((domain) => {
              const isExpanded = expandedHolisticId === domain.id;

              return (
                <article key={domain.id} className="holistic-card">
                  <button
                    type="button"
                    className="row-between"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      alignItems: 'flex-start',
                      minHeight: 44,
                    }}
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedHolisticId((prev) =>
                        prev === domain.id ? null : domain.id
                      )
                    }
                  >
                    <div className="stack-xs" style={{ minWidth: 0, flex: '1 1 auto' }}>
                      <div className="row" style={{ gap: 7 }}>
                        <Leaf
                          size={16}
                          aria-hidden="true"
                          style={{ color: 'var(--accent-moss)', flexShrink: 0 }}
                        />
                        <h2 className="h3">{domain.domain}</h2>
                      </div>
                      <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                        {domain.tagline}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      style={{ color: 'var(--ink-secondary)', flexShrink: 0, marginTop: 2 }}
                    >
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>

                  {isExpanded ? (
                    <div
                      className="stack-md anim-fade-up"
                      style={{
                        borderTop: '1px solid var(--border-hairline)',
                        paddingTop: 'var(--space-3)',
                      }}
                    >
                      <div className="stack-xs">
                        <span className="eyebrow">Evidence Summary</span>
                        <p style={{ fontSize: 'var(--text-sm)' }}>
                          {domain.evidenceSummary}
                        </p>
                      </div>

                      <div className="stack-xs">
                        <span className="eyebrow">Neurobiological Mechanism</span>
                        <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                          {domain.mechanism}
                        </p>
                      </div>

                      <div className="stack-xs">
                        <span className="eyebrow">Verbatim Screening Questions</span>
                        <ul className="stack-xs">
                          {domain.screeningQuestions.map((question) => (
                            <li
                              key={question}
                              className="dev-tab-panel serif"
                              style={{ fontStyle: 'italic' }}
                            >
                              {question}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="stack-xs">
                        <span className="eyebrow">PCP / Medical Rule-Outs</span>
                        <ul className="concept-bullets">
                          {domain.medicalRuleOuts.map((ruleOut) => (
                            <li key={ruleOut} style={{ fontSize: 'var(--text-sm)' }}>
                              {ruleOut}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="stack-xs">
                        <div className="row-between">
                          <span className="eyebrow">Age-Banded High-Yield Interventions</span>
                          {activeLensLabel ? (
                            <span className="subtle-text">
                              Highlighting {activeLensLabel}
                            </span>
                          ) : null}
                        </div>
                        <div className="stack-xs">
                          {DEV_BANDS.map(({ ageBand, field, label }) => {
                            const isHighlighted = ageLens === ageBand;
                            return (
                              <div
                                key={ageBand}
                                className="dev-tab-panel"
                                style={
                                  isHighlighted
                                    ? {
                                        borderColor: 'var(--accent-moss)',
                                        backgroundColor: 'var(--accent-moss-soft)',
                                        borderWidth: 1.5,
                                      }
                                    : undefined
                                }
                              >
                                <div className="row-between" style={{ marginBottom: 4 }}>
                                  <strong
                                    style={{
                                      fontSize: 'var(--text-xs)',
                                      color: isHighlighted
                                        ? 'var(--accent-moss-ink)'
                                        : 'var(--ink-secondary)',
                                      textTransform: 'uppercase',
                                      letterSpacing: '0.05em',
                                    }}
                                  >
                                    {label}
                                  </strong>
                                  {isHighlighted ? (
                                    <span className="badge">Active Lens</span>
                                  ) : null}
                                </div>
                                <p>{domain.highYieldInterventions[field]}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="safeguard-box stack-xs">
                        <div className="row" style={{ gap: 7 }}>
                          <ShieldAlert size={17} aria-hidden="true" style={{ flexShrink: 0 }} />
                          <strong>
                            Clinical Safeguards (ED-Safe · Trauma-Sensitive · ND-Affirming)
                          </strong>
                        </div>
                        <ul
                          className="stack-xs"
                          style={{ paddingLeft: 18, listStyle: 'disc' }}
                        >
                          {domain.clinicalSafeguards.map((safeguard) => (
                            <li key={safeguard} style={{ lineHeight: 'var(--leading-snug)' }}>
                              {safeguard}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="citation-line">
                        <BookOpen
                          size={12}
                          aria-hidden="true"
                          style={{ display: 'inline', marginRight: 6, verticalAlign: '-1px' }}
                        />
                        {domain.keyCitation}
                      </p>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* =====================================================================
          TAB 3: PRESCRIBER SCRIPTS
         ===================================================================== */}
      {activeTab === 'scripts' ? (
        <section
          className="stack-md"
          data-accent="ocean"
          aria-label="Prescriber collaboration scripts"
        >
          <div className="safeguard-box row" role="note" style={{ alignItems: 'flex-start' }}>
            <FileText
              size={18}
              aria-hidden="true"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <span>
              Confirm an active signed Release of Information (ROI) before sending. Report
              objective rating-scale deltas and observations while keeping all dosing
              decisions with the prescriber.
            </span>
          </div>

          <div className="stack-md">
            {prescriberTemplates.map((template) => {
              const copyKey = `tpl-${template.id}`;
              const isCopied = copiedId === copyKey;

              return (
                <article key={template.id} className="card stack-sm">
                  <div className="stack-xs">
                    <span className="eyebrow">SBAR Prescriber Bridge Template</span>
                    <h2 className="h3">{template.title}</h2>
                    <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                      {template.scenario}
                    </p>
                  </div>

                  <div className="dev-tab-panel">
                    <span
                      className="eyebrow"
                      style={{ display: 'block', marginBottom: 4 }}
                    >
                      When to Use
                    </span>
                    <p>{template.whenToUse}</p>
                  </div>

                  <div className="prescriber-script-box">
                    <div className="row-between">
                      <span
                        className="eyebrow"
                        style={{ color: 'var(--accent-ocean-ink)' }}
                      >
                        Ready-to-Send Template
                      </span>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => void handleCopy(copyKey, template.templateText)}
                      >
                        {isCopied ? (
                          <>
                            <Check size={15} aria-hidden="true" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={15} aria-hidden="true" />
                            <span>Copy to Clipboard</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre
                      className="prescriber-script-text"
                      style={{ margin: 0, overflowX: 'auto' }}
                    >
                      {template.templateText}
                    </pre>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
