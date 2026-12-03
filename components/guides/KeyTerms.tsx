"use client";
import { useMemo, useSyncExternalStore } from "react";
import { NO_DEFINITION } from "@/components/study/AnswerCard";
import { useDefinitions, useDefinitionsFailed } from "@/components/study/useDefinitions";
import { ALL_PROMPTS } from "@/lib/guides/prompts";
import type { KeyTerm } from "@/lib/guides/types";
import { definitionOf } from "@/lib/questions/defs";
import { addTerms, removeTerm, studySnapshot, subscribeStudy, termKey } from "@/lib/study";

const NONE: never[] = [];
const none = () => NONE;

/** A unit's key terms. Each is an answer on one of the unit's prompt boards, shown with the definition the game
    already has for it and a button that puts it on the study list. */
export function KeyTerms({ terms }: { terms: KeyTerm[] }) {
  const list = useSyncExternalStore(subscribeStudy, studySnapshot, none);
  const onList = useMemo(() => new Set(list.map(termKey)), [list]);
  const rows = useMemo(() => {
    const byId = new Map(ALL_PROMPTS.map((q) => [q.id, q]));
    return terms.map((t) => ({ term: t, question: byId.get(t.promptId) })).filter((r) => r.question?.a.some((a) => a[0] === r.term.answer));
  }, [terms]);
  const defs = useDefinitions([...new Set(rows.map((r) => r.question!.cluster))].join(","));
  const failed = useDefinitionsFailed();
  if (!rows.length) return null;
  return (
    <section className="card" id="keyTerms">
      <h3>Key terms</h3>
      <ul className="studyterms">
        {rows.map(({ term, question }) => {
          const loaded = defs[question!.cluster];
          const text = loaded ? definitionOf(loaded, term.promptId, term.answer) : null;
          const saved = onList.has(termKey(term));
          return (
            <li key={termKey(term)} className="studyTerm keyterm" data-answer={term.answer}>
              <div className="stmain">
                <div className="sthead"><b>{term.answer}</b></div>
                <p className={`stdef${text ? "" : " mute"}`}>{!loaded ? (failed.has(question!.cluster) ? "Could not load the definition. Check your connection." : "Loading") : text ?? NO_DEFINITION}</p>
              </div>
              <div className="stbtns">
                <button type="button" className="ghost mini" aria-pressed={saved} aria-label={`${saved ? "Remove from" : "Add to"} study list: ${term.answer}`} onClick={() => (saved ? removeTerm(term) : addTerms([term]))}>{saved ? "On study list" : "Add to study list"}</button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
