import * as React from "react";

// React's ViewTransition ships with Next's own React; the installed types don't list it yet.
const { ViewTransition } = React as unknown as {
  ViewTransition: React.ComponentType<{ enter?: string; exit?: string; default?: string; children: React.ReactNode }>;
};

/** One page of the site. Moving between pages crossfades the old one into the new one. */
export default function View({ id, html }: { id: string; html: string }) {
  return (
    <ViewTransition enter="pg" exit="pg" default="none">
      <main className="view" id={`v-${id}`} dangerouslySetInnerHTML={{ __html: html }} />
    </ViewTransition>
  );
}
