"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

// Removes itself at the end of 4 January 2027, Lagos time.
const EXPIRES = Date.parse("2027-01-05T00:00:00+01:00");
const subscribe = () => () => {};

export default function AnnouncementBar() {
  const show = useSyncExternalStore(subscribe, () => Date.now() < EXPIRES, () => false);
  if (!show) return null;

  return (
    <div className="bg-brand-red px-6 py-2 text-center text-sm font-medium text-white">
      NMDPRA petroleum liquid and gas import permits move to ALPAS on 4 January 2027.{" "}
      <Link
        href="/insights/nmdpra-alpas-portal-import-permit-migration"
        className="font-semibold underline underline-offset-2"
      >
        See the readiness checklist
      </Link>
    </div>
  );
}
