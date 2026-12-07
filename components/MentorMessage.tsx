'use client';
import ReactMarkdown from 'react-markdown';

/**
 * Toont een mentor-antwoord als losse blokken (Kern, ISACA-redenering, Oefenvraag, ...).
 * De mentor gebruikt vaste ###-kopjes (zie lib/master-prompt.ts); oudere antwoorden zonder
 * kopjes worden gewoon als Markdown getoond.
 */

interface Section {
  title: string;
  body: string;
}

const OPTION_RE = /^\s*(?:[-*]\s*)?\*{0,2}([A-D])[.):]\*{0,2}\s+(.+)$/;

export function parseSections(content: string): { intro: string; sections: Section[] } {
  const parts = content.split(/^#{2,4}\s+(.+?)\s*#*\s*$/m);
  const intro = parts[0].trim();
  const sections: Section[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    sections.push({ title: parts[i].replace(/\*\*/g, '').trim(), body: (parts[i + 1] ?? '').trim() });
  }
  return { intro, sections };
}

function splitOptions(body: string) {
  const stem: string[] = [];
  const options: { letter: string; text: string }[] = [];
  for (const line of body.split('\n')) {
    const m = line.match(OPTION_RE);
    if (m) options.push({ letter: m[1], text: m[2].trim() });
    else if (options.length === 0) stem.push(line);
    else if (line.trim()) stem.push(line); // tekst na de opties (bijv. "Wat kies je?")
  }
  return { stem: stem.join('\n').trim(), options };
}

function kindOf(title: string, body: string): string {
  const t = title.toLowerCase();
  if (t.startsWith('kern')) return 'key';
  if (t.startsWith('oordeel')) return /❌|niet goed|onjuist|fout/i.test(body) ? 'bad' : 'good';
  if (t.startsWith('waarom niet')) return 'others';
  if (t.startsWith('oefenvraag')) return 'question';
  if (t.startsWith('volgende stap')) return 'next';
  if (t.startsWith('les')) return 'lesson';
  if (t.includes('valkuil')) return 'warn';
  return 'plain';
}

/** Eerste zin van het belangrijkste blok, voor ingeklapte oudere berichten. */
export function summaryOf(content: string): string {
  const { intro, sections } = parseSections(content);
  const main =
    sections.find((s) => /^(oordeel|kern)/i.test(s.title)) ?? sections.find((s) => /^oefenvraag/i.test(s.title));
  const raw = (main ? (/^oefenvraag/i.test(main.title) ? 'Oefenvraag: ' : '') + splitOptions(main.body).stem : intro || content)
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return raw.length > 140 ? `${raw.slice(0, 137)}…` : raw;
}

export function hasOpenQuestion(content: string): boolean {
  const q = parseSections(content).sections.find((s) => /^oefenvraag/i.test(s.title));
  return !!q && splitOptions(q.body).options.length >= 2;
}

export default function MentorMessage({
  content,
  onAnswer,
}: {
  content: string;
  /** Alleen bij het laatste bericht: maakt de opties van een oefenvraag klikbaar. */
  onAnswer?: (letter: string) => void;
}) {
  const { intro, sections } = parseSections(content);

  if (sections.length === 0) {
    return (
      <div className="markdown">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    );
  }

  return (
    <div className="mentor-msg">
      {intro && (
        <div className="markdown">
          <ReactMarkdown>{intro}</ReactMarkdown>
        </div>
      )}
      {sections.map((s, i) => {
        const kind = kindOf(s.title, s.body);
        if (kind === 'others') {
          return (
            <details key={i} className="sec sec-others">
              <summary>{s.title}</summary>
              <div className="markdown">
                <ReactMarkdown>{s.body}</ReactMarkdown>
              </div>
            </details>
          );
        }
        if (kind === 'question') {
          const { stem, options } = splitOptions(s.body);
          return (
            <div key={i} className="sec sec-question">
              <div className="sec-title">{s.title}</div>
              <div className="markdown">
                <ReactMarkdown>{stem}</ReactMarkdown>
              </div>
              {options.length > 0 && (
                <div className="mc-options">
                  {onAnswer && <p className="mc-hint">Kies een optie en typ erachter waarom: dat oefent de ISACA-redenering.</p>}
                  {options.map((o) =>
                    onAnswer ? (
                      <button key={o.letter} className="mc-option" onClick={() => onAnswer(o.letter)}>
                        <span className="quiz-letter">{o.letter}</span>
                        <span className="mc-text">
                          <ReactMarkdown>{o.text}</ReactMarkdown>
                        </span>
                      </button>
                    ) : (
                      <div key={o.letter} className="mc-option static">
                        <span className="quiz-letter">{o.letter}</span>
                        <span className="mc-text">
                          <ReactMarkdown>{o.text}</ReactMarkdown>
                        </span>
                      </div>
                    ),
                  )}
                </div>
              )}
            </div>
          );
        }
        return (
          <div key={i} className={`sec sec-${kind}`}>
            <div className="sec-title">{s.title}</div>
            <div className="markdown">
              <ReactMarkdown>{s.body}</ReactMarkdown>
            </div>
          </div>
        );
      })}
    </div>
  );
}
