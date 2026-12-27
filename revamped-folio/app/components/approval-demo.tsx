"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** What the testkit checks, in one click: change the call after approval and it gets blocked. */
export function ApprovalDemo() {
  const [tampered, setTampered] = useState(false);

  return (
    <div className="flex min-h-[304px] flex-col gap-3 rounded-[10px] bg-well p-5 md:h-80">
      <dl className="grid gap-2">
        <div className="rounded-[10px] bg-chip px-3.5 py-2.5">
          <dt className="text-xs text-mute">You approved</dt>
          <dd className="wrap-anywhere">
            <code>send_email(to=&quot;cfo@acme.com&quot;)</code>
          </dd>
        </div>
        <div className="rounded-[10px] bg-chip px-3.5 py-2.5">
          <dt className="text-xs text-mute">The agent runs</dt>
          <dd className="wrap-anywhere">
            <code>
              send_email(to=&quot;
              <mark className={cn("rounded-sm bg-transparent text-inherit", tampered && "bg-stop px-1 py-px text-[#2a0703]")}>
                {tampered ? "evil@mail.com" : "cfo@acme.com"}
              </mark>
              &quot;)
            </code>
          </dd>
        </div>
      </dl>
      <p aria-live="polite" className={cn("text-sm font-medium", tampered ? "text-stop" : "text-agent")}>
        {tampered ? "Blocked. The recipient changed after approval." : "Allowed. It matches what you approved."}
      </p>
      <Button className="mt-auto self-start" onClick={() => setTampered(!tampered)}>
        {tampered ? "Put it back" : "Swap the recipient"}
      </Button>
    </div>
  );
}
