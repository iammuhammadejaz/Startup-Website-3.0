"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { requestQuote, type QuoteState } from "@/app/actions";
import { backings, generalQuestion, patchTypes, privacyPath, services, site } from "@/lib/site";

export function QuoteForm({ product: initial = "", general }: { product?: string; general?: boolean }) {
  // Used when the form is sent before the page's code has loaded. It also gives the form its method="post" and action.
  const [early, action] = useActionState<QuoteState, FormData>(requestQuote, null);
  const [answer, setAnswer] = useState<QuoteState>(null);
  const [pending, startTransition] = useTransition();
  const state = answer ?? early;
  const [product, setProduct] = useState(initial);
  const [fileError, setFileError] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const notes = useRef<HTMLTextAreaElement>(null);
  const asking = product === generalQuestion;
  const isPatch = patchTypes.some((p) => p.id === product && p.id !== "DTF sheets");

  useEffect(() => {
    const choose = (e: Event) => setProduct((e as CustomEvent<string>).detail);
    window.addEventListener("quote-product", choose);
    // A design from the patch maker or mockup studio arrives as a picture plus a short description.
    const attach = (e: Event) => {
      const { image, details, product: suggested } = (e as CustomEvent<{ image: File; details: string; product: string }>).detail;
      // Keeps a choice the visitor already made when the design doesn't decide it.
      setProduct((now) => (suggested === "Not sure yet" && now ? now : suggested));
      setFileError("");
      if (file.current) {
        const data = new DataTransfer();
        data.items.add(image);
        file.current.files = data.files;
      }
      if (notes.current) {
        const own = notes.current.value.split("\n").filter((l) => !l.startsWith("My design:")).join("\n");
        notes.current.value = [own, details].filter(Boolean).join("\n");
      }
    };
    window.addEventListener("quote-design", attach);
    return () => {
      window.removeEventListener("quote-product", choose);
      window.removeEventListener("quote-design", attach);
    };
  }, []);

  if (state?.ok)
    return (
      <div className="form sent">
        <h3>{asking ? "Message received" : "Request received"}</h3>
        <p>{state.message}</p>
        <dialog className="thanks" aria-labelledby="thanks-title" ref={(box) => { if (box && !box.open) box.showModal(); }}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
          <div>
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" /><path d="m14 25 7 7 14-15" /></svg>
            <h2 id="thanks-title">Thank you!</h2>
            <p>{state.message}</p>
            <button className="btn" autoFocus onClick={(e) => e.currentTarget.closest("dialog")?.close()}>Close</button>
          </div>
        </dialog>
      </div>
    );

  return (
    <form
      className="form"
      action={action}
      onSubmit={(e) => {
        // Submitting by hand keeps what people typed if something goes wrong.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(async () => {
          let result: QuoteState;
          try {
            result = await requestQuote(null, data);
          } catch {
            // No connection, or the server didn't answer.
            result = { ok: false, message: `We couldn't send your ${asking ? "message" : "request"}. Check your connection and try again, or email ${site.email}.` };
          }
          startTransition(() => setAnswer(result));
        });
      }}
    >
      <label className="wide">
        What do you need?
        <select name="product" required value={product} onChange={(e) => setProduct(e.target.value)}>
          <option value="">Choose one</option>
          {general && <option>{generalQuestion}</option>}
          <optgroup label="Patches and transfers">
            {patchTypes.map((p) => <option key={p.id}>{p.id}</option>)}
          </optgroup>
          <optgroup label="Artwork services">
            {services.map((s) => <option key={s.id}>{s.id}</option>)}
          </optgroup>
          <option>Not sure yet</option>
        </select>
      </label>
      {!asking && <label>
        Quantity
        <input name="quantity" type="number" min="1" inputMode="numeric" placeholder="100" />
      </label>}
      {!asking && <label>
        Size
        <input name="size" placeholder="3 x 3 inches" />
      </label>}
      {isPatch && (
        <label className="wide">
          Backing
          <select name="backing" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            {backings.map(([b]) => <option key={b}>{b}</option>)}
          </select>
        </label>
      )}
      <label className="wide">
        {asking ? "Add a file" : "Your artwork"} <small>Optional, up to 4 MB.{!asking && " A sketch or photo is fine."}</small>
        <input
          ref={file}
          name="artwork"
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.svg,.pdf,.ai,.eps,.psd"
          aria-describedby="file-error"
          onChange={(e) => {
            const tooBig = (e.target.files?.[0]?.size ?? 0) > 4 * 1024 * 1024;
            // Taking the big file out again means the form can still be sent, with a link instead.
            if (tooBig) e.target.value = "";
            setFileError(tooBig ? "That file is over 4 MB, so it wasn’t added. Paste a link to it below instead." : "");
          }}
        />
        <span id="file-error" className="error" role="alert">{fileError}</span>
      </label>
      <label className="wide">
        {asking ? "File link" : "Artwork link"} <small>Optional, for files over 4 MB</small>
        <input name="link" inputMode="url" autoCapitalize="none" spellCheck={false} placeholder="Google Drive or Dropbox link" aria-describedby="link-help" />
      </label>
      <p className="note wide" id="link-help">Make sure anyone with the link can open it. You can also send big files on <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="wide">
        Phone number
        <input name="phone" type="tel" required autoComplete="tel" placeholder="Include your country code" />
      </label>
      <label className="wide">
        {asking ? "Your question" : <>Anything else? <small>Deadline, colors, where the patches will go</small></>}
        <textarea ref={notes} name="notes" rows={asking ? 5 : 3} required={asking} />
      </label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn wide" disabled={pending}>{pending ? "Sending…" : asking ? "Send message" : "Request my free quote"}</button>
      <p className="note wide">We use your details to reply to your request. See our <Link href={privacyPath}>privacy policy</Link>.</p>
      {state && <p className="error wide" role="alert">{state.message}</p>}
    </form>
  );
}
