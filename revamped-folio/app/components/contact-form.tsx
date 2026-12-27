"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { EMAIL, mailto } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = String(new FormData(event.currentTarget).get("subject"));
    setStatus("Approved. Opening your email app.");
    location.href = mailto(subject);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Address copied.");
    } catch {
      setStatus("Couldn’t copy. Select the address above instead.");
    }
  };

  return (
    <form onSubmit={submit}>
      <h3 className="text-xl font-[550] tracking-[-.02em]">Send an email to Gaurav?</h3>
      <code className="mt-2 mb-5 block text-soft wrap-anywhere">to: {EMAIL}</code>
      <label htmlFor="subject" className="mb-1.5 block text-xs text-soft">
        Subject
      </label>
      <input
        id="subject"
        name="subject"
        defaultValue="Let’s build an agent"
        autoComplete="off"
        className="mb-5 min-h-12 w-full rounded-xl border border-line-strong bg-white/5 px-3.5"
      />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="approve">
          Approve and open email
        </Button>
        <Button onClick={copy}>Copy address</Button>
      </div>
      <p role="status" className="mt-3 min-h-[1.6em] text-sm text-agent">
        {status}
      </p>
    </form>
  );
}
