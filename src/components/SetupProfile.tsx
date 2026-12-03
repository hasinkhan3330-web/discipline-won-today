import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Pencil, Plus, Save, ShieldCheck, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AX, buttonStyle } from "@/tabs/styles";
import { contractStyles as cs } from "@/components/verified/ContractVisuals";
import { answerFor, fieldsFor, hasAnswer, optionLabel, setupCompleteness, validateAnswer, type Field, type SetupSnapshot } from "@/lib/setup-profile";
import { deleteSetupAnswers, readSetupProfile, saveSetupAnswer } from "@/lib/setup-profile-data";

export function SetupProfile({ userId }: { userId: string | null }) {
  const [data, setData] = useState<SetupSnapshot | null>(null);
  const [editing, setEditing] = useState<Field | null>(null);
  const [value, setValue] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    let active = true;
    if (!userId) return;
    readSetupProfile(userId).then(result => { if (active) { setData(result); setError(""); } })
      .catch(() => { if (active) setError("Could not load your profile answers. Please try again."); });
    return () => { active = false; };
  }, [userId, reload]);

  const begin = (field: Field) => {
    if (!data) return;
    const answer = answerFor(field, data);
    setEditing(field); setValue(hasAnswer(answer) ? typeof answer === "object" ? JSON.stringify(answer) : String(answer) : "");
    setConfirmed(data.slots["adult_confirmed"]?.value === true); setSaved(""); setError(""); setConfirmDelete(false);
  };
  const save = async () => {
    if (!editing || !userId || busy) return;
    const validation = validateAnswer(editing, value, confirmed);
    if (validation) { setError(validation); return; }
    setBusy(true); setError("");
    try {
      const fresh = await saveSetupAnswer(userId, editing, value, confirmed);
      setData(fresh); setSaved(editing.key); setEditing(null);
    } catch {
      // A multi-store save can be partial; never claim Saved until every write and readback succeeds.
      setError("Could not finish saving. Some details may have saved; your answer is still here. Please retry.");
    } finally { setBusy(false); }
  };
  const remove = async () => {
    if (!userId || busy) return;
    setBusy(true); setError(""); setSaved("");
    try { setData(await deleteSetupAnswers(userId)); setConfirmDelete(false); setEditing(null); setSaved("deleted"); }
    catch { setError("Could not finish deleting your answers. Please retry; your account has not been deleted."); }
    finally { setBusy(false); }
  };
  const control = buttonStyle("ghost");
  const fields = data ? fieldsFor(data) : [];
  const missing = (f: Field) => !data || !hasAnswer(answerFor(f, data)) || (f.type === "age" && data.slots["adult_confirmed"]?.value !== true);
  const ordered = [...fields.filter(missing), ...fields.filter(f => !missing(f))];
  return <div className="ax-onboarding__shell mx-auto w-full max-w-[430px] px-4 pb-8" style={{ color: AX.text, fontFamily: AX.font }}>
    <header className="flex items-center justify-between gap-3 py-4"><strong>AXEN SETUP</strong><b aria-label="Setup completion">{data ? `${setupCompleteness(data)}%` : "—"}</b></header>
    <h1 className="mb-3 text-xl font-semibold">Your AXEN profile answers</h1>
    {!data && <p role="status" className="py-4">{error || "Loading…"}</p>}
    {!data && error && <Button onClick={() => setReload(r => r + 1)} style={control}>Retry</Button>}
    {data && <div className={`${cs.scope} mt-2`}>
      {ordered.map((field, index) => {
        const answer = answerFor(field, data);
        const complete = !missing(field);
        const display = !hasAnswer(answer) ? "Not answered" : field.type === "age" ? `${answer} years` : typeof answer === "object" ? JSON.stringify(answer) : optionLabel(field, String(answer));
        const last = index === ordered.length - 1;
        const nodeStyle = complete
          ? { background: "var(--ct-lime, #B6F500)", color: "var(--ct-ink, #070A14)", borderColor: "var(--ct-lime, #B6F500)", boxShadow: "0 0 12px color-mix(in srgb, var(--ct-lime, #B6F500) 20%, transparent)" }
          : { background: "var(--ct-ink, #070A14)", color: "var(--ct-muted, #A9B0CC)", borderColor: "var(--ct-violet, #8B5CF6)" };
        return <section key={field.key} className="ax-onboarding__step flex min-w-0 gap-3">
          <div className="flex w-7 shrink-0 flex-col items-center" aria-hidden="true">
            <div className={`${cs.node} ${complete ? cs.nodeComplete : ""} grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[10px] transition-all duration-200`} style={nodeStyle}>{String(index + 1).padStart(2, "0")}</div>
            {!last && <div className="min-h-4 w-px flex-1 transition-colors duration-200" style={{ background: complete ? "var(--ct-lime, #B6F500)" : "var(--ct-border, #232D52)" }} />}
          </div>
          <div className={`${cs.stepBody} min-w-0 flex-1 ${last ? "" : "pb-5"}`}>
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0 flex-1"><h2 className="text-sm font-semibold">{field.label}</h2><p className="mt-1 whitespace-pre-wrap break-words text-sm" style={{ color: AX.muted }}>{display}</p></div>
              <Button variant="ghost" disabled={busy} aria-label={`${complete ? "Edit" : "Add"} ${field.label}`} onClick={() => begin(field)} className="min-h-11 shrink-0" style={control}>{complete ? <Pencil /> : <Plus />}{complete ? "Edit" : "Add"}</Button>
            </div>
            {saved === field.key && <p role="status" className="mt-2 flex items-center gap-1 text-sm" style={{ color: AX.success }}><Check size={16} />Saved</p>}
            {editing?.key === field.key && <form noValidate className="mt-4 grid min-w-0 gap-3" onSubmit={e => { e.preventDefault(); void save(); }}>
              {field.options ? <div className="ax-onboarding__options flex flex-wrap gap-2">{field.options.map(option => <Button type="button" variant="outline" key={option} aria-pressed={String(option) === value} disabled={busy} onClick={() => { setValue(String(option)); setError(""); }} className={`h-auto min-h-11 max-w-full flex-1 whitespace-normal break-words px-3 py-2 ${String(option) === value ? "is-selected" : ""}`} style={{ ...control, borderColor: String(option) === value ? AX.cyan : AX.border, color: String(option) === value ? AX.cyan : AX.text }}>{optionLabel(field, option)}{String(option) === value && <Check />}</Button>)}</div>
                : <><label className="text-sm" htmlFor={`setup-${field.key}`}>{field.label}</label><input id={`setup-${field.key}`} type={field.type === "age" || field.type === "number" ? "number" : field.type === "time" ? "time" : "text"} inputMode={field.type === "age" ? "numeric" : field.type === "number" ? "decimal" : undefined} min={field.type === "age" ? 18 : field.min} max={field.type === "age" ? 120 : field.max} step={field.type === "age" ? 1 : "any"} maxLength={field.maxLength ?? 300} value={value} onChange={e => { setValue(e.target.value); setError(""); }} disabled={busy} className="min-h-11 w-full min-w-0 rounded-md border px-3 py-2 text-base" style={{ color: AX.text, background: AX.surface, borderColor: AX.border }} /></>}
              {field.type === "age" && <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} disabled={busy} className="h-5 w-5 shrink-0" />I confirm I am 18 or older</label>}
              {error && <p role="alert" className="ax-onboarding__error text-sm" style={{ color: AX.danger }}>{error}</p>}
              <div className="flex flex-wrap gap-2"><Button type="submit" disabled={busy} className="min-h-11" style={buttonStyle()}><Save />{busy ? "Saving…" : "Save"}</Button><Button type="button" disabled={busy} onClick={() => { setEditing(null); setError(""); }} className="min-h-11" variant="ghost" style={control}><X />Cancel</Button></div>
            </form>}
          </div>
        </section>;
      })}
    </div>}
    <div className="pt-6">
      <p className="flex items-start gap-2 text-xs leading-relaxed" style={{ color: AX.muted }}><ShieldCheck size={16} className="shrink-0" /><span>Your answers personalize AXEN and are never shared or sold. <Link to="/privacy" className="underline" style={{ color: AX.cyan }}>Privacy Policy</Link></span></p>
      {data && <Button variant="ghost" disabled={busy} onClick={() => { setConfirmDelete(true); setEditing(null); setError(""); }} className="mt-4 h-auto min-h-11 max-w-full whitespace-normal text-left" style={{ ...control, color: AX.danger }}><Trash2 />Delete my profile answers</Button>}
      {confirmDelete && <div role="alertdialog" aria-label="Delete profile answers" className="mt-4 grid gap-3"><p className="text-sm">Delete your Setup, onboarding and Coach profile answers? Your account, alarms, habits, plans, coins and streak stay unchanged.</p><div className="flex flex-wrap gap-2"><Button disabled={busy} onClick={() => void remove()} className="min-h-11" style={{ ...control, color: AX.danger }}><Trash2 />{busy ? "Deleting…" : "Delete answers"}</Button><Button disabled={busy} onClick={() => setConfirmDelete(false)} className="min-h-11" style={control}>Cancel</Button></div></div>}
      {data && error && !editing && <p role="alert" className="mt-3 text-sm" style={{ color: AX.danger }}>{error}</p>}
      {saved === "deleted" && <p role="status" className="mt-3 text-sm" style={{ color: AX.success }}>Profile answers deleted</p>}
    </div>
  </div>;
}