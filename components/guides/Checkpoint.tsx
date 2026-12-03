"use client";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { AnswerBoard, AnswerBoards } from "@/components/study/AnswerBoard";
import { MAX_ANSWER_LENGTH, dailyIds, matchDetail } from "@/lib/game-engine";
import { checkpointRound } from "@/lib/guides/prompts";
import { CHECKPOINT_PASS, CHECKPOINT_SIZE, isCleared, isProgressPersistent, passes, progressSnapshot, saveCleared, serverProgress, subscribeProgress } from "@/lib/guides/progress";
import { QUESTIONS } from "@/lib/questions";
import { LEVELS } from "@/lib/scoring";
import type { AnswerRow, Question } from "@/types";

interface Result {
  question: Question;
  row: AnswerRow | null;
  typed: string;
}

/* A unit's checkpoint: three prompts tagged to the unit, no clock. An answer that is not on the board can be tried
   again; "Show the board" gives the prompt up. The board opens after each prompt. Credit on two of the three clears
   the unit. A checkpoint is practice: it is not scored, logged or counted in any stat.

   It never uses a prompt from one of today's daily rounds, whose boards are still sealed on the leaderboard. */
export function Checkpoint({ unit, nextHref, nextLabel }: { unit: string; nextHref: string; nextLabel: string }) {
  const progress = useSyncExternalStore(subscribeProgress, progressSnapshot, serverProgress);
  const [round, setRound] = useState<Question[] | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [shown, setShown] = useState(false); // the current prompt is answered and its board is open
  const [tries, setTries] = useState<string[]>([]);
  const [suggestion, setSuggestion] = useState<{ typed: string; answer: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const cleared = isCleared(progress, unit);

  function start() {
    setRound(checkpointRound(unit, CHECKPOINT_SIZE, { avoid: dailyIds(QUESTIONS) }));
    setResults([]);
    setShown(false);
    setTries([]);
    setSuggestion(null);
  }

  if (!round) {
    return (
      <section className="card checkpoint" id="checkpoint" data-state="idle">
        <h3>Checkpoint</h3>
        <p>Three prompts from this unit, with no clock. Each has many correct answers: type one. Get credit on {CHECKPOINT_PASS} of the {CHECKPOINT_SIZE} to clear the unit.</p>
        {cleared && <p className="cleared" id="unitCleared">You have cleared this unit. You can take the checkpoint again for practice.</p>}
        <div className="row left">
          <button type="button" id="checkpointStart" onClick={start}>{cleared ? "Practice again" : "Start checkpoint"}</button>
          {cleared && <Link className="btnlink ghost" href={nextHref}>{nextLabel}</Link>}
        </div>
      </section>
    );
  }
  if (round.length < CHECKPOINT_SIZE) {
    return (
      <section className="card checkpoint" id="checkpoint" data-state="short">
        <h3>Checkpoint</h3>
        <p className="warn">This unit does not have enough prompts free for a checkpoint today. Try again tomorrow.</p>
      </section>
    );
  }

  const idx = Math.min(results.length - (shown ? 1 : 0), round.length - 1);
  const question = round[idx];
  const credit = results.filter((r) => r.row).length;
  const done = results.length === round.length && !shown;

  function settle(row: AnswerRow | null, typed: string) {
    const all = [...results, { question, row, typed }];
    setResults(all);
    setShown(true);
    setSuggestion(null);
    // saved as soon as the last prompt is settled, so closing the page on the last board does not lose the unit
    if (all.length === round!.length && passes(all.filter((r) => r.row).length)) saveCleared(unit);
  }
  function submit() {
    const v = (input.current?.value ?? "").trim();
    if (!v) return;
    const found = matchDetail(question, v);
    if (found?.exact) return settle(found.row, v);
    if (found) {
      // a near miss is offered, not taken: submitting the same text again accepts it
      if (suggestion && suggestion.typed === v) return settle(found.row, v);
      setSuggestion({ typed: v, answer: found.row[0] });
      input.current?.focus();
      return;
    }
    setSuggestion(null);
    setTries([...tries, v]);
    if (input.current) {
      input.current.value = "";
      input.current.focus();
    }
  }
  function next() {
    setShown(false);
    setTries([]);
    setSuggestion(null);
  }

  if (done) {
    const passed = passes(credit);
    return (
      <section className="card checkpoint" id="checkpoint" data-state="done" data-passed={passed}>
        <h3>Checkpoint</h3>
        <p className={passed ? "cleared" : "warn"} id="checkpointResult" role="status">
          Credit on {credit} of {round.length}. {passed ? "Unit cleared." : `You need ${CHECKPOINT_PASS}. Read the cards again, then try a new checkpoint.`}
        </p>
        {passed && !isProgressPersistent() && <p className="mute">This browser is blocking storage, so your progress lasts only until you close the page.</p>}
        <div className="row left">
          {passed && <Link className="btnlink" id="checkpointNext" href={nextHref}>{nextLabel}</Link>}
          <button type="button" className={passed ? "ghost" : undefined} id="checkpointAgain" onClick={start}>{passed ? "Practice again" : "New checkpoint"}</button>
        </div>
      </section>
    );
  }

  const last = shown ? results[results.length - 1] : null;
  return (
    <section className="card checkpoint" id="checkpoint" data-state={shown ? "board" : "asking"}>
      <div className="headrow">
        <h3>Checkpoint</h3>
        <span className="mute" id="checkpointCount">Prompt {idx + 1} of {round.length}</span>
      </div>
      <p className="cpq" id="cpq" data-prompt={question.id}>{question.q}</p>
      {last ? (
        <>
          <p className={`you ${last.row ? `c${last.row[1]}` : "cx"}`} id="cpYou" role="status">
            {last.row ? `You: ${last.row[0]} · ${LEVELS[last.row[1]].name}` : `You: ${last.typed || "no answer"} · No credit`}
          </p>
          <AnswerBoards>
            <AnswerBoard question={question} mine={last.row} />
          </AnswerBoards>
          <p className="why">{question.why}</p>
          <div className="row left">
            <button type="button" id="cpNext" autoFocus onClick={next}>{results.length === round.length ? "See result" : "Next prompt"}</button>
          </div>
        </>
      ) : (
        <>
          <div className="cpstatus" role="status" aria-live="polite">
            {suggestion ? (
              <>
                <span>Did you mean</span>
                <button type="button" className="ghost mini" id="cpSuggest" onClick={() => { const found = matchDetail(question, suggestion.typed); if (found) settle(found.row, suggestion.typed); }}>{suggestion.answer}?</button>
                <span>Enter to accept, or keep typing.</span>
              </>
            ) : tries.length > 0 && <span key={tries.length}>“{tries[tries.length - 1]}” is not on the board. Try another answer.</span>}
          </div>
          <form className="cpform" autoComplete="off" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <input
              ref={input}
              id="cpAnswer"
              key={`${question.id}-${idx}`}
              type="text"
              aria-label="Your answer"
              aria-describedby="cpq"
              maxLength={MAX_ANSWER_LENGTH}
              autoCapitalize="off"
              autoCorrect="on"
              spellCheck
              autoFocus
              onInput={(e) => { if (suggestion && e.currentTarget.value.trim() !== suggestion.typed) setSuggestion(null); }}
            />
            <button type="submit" id="cpSubmit">Check</button>
            <button type="button" className="ghost" id="cpGiveUp" onClick={() => settle(null, tries[tries.length - 1] ?? "")}>Show the board</button>
          </form>
        </>
      )}
    </section>
  );
}
