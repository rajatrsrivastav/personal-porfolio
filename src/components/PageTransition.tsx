import * as React from 'react';

// Next's App Router supplies React 19.3. The package's React 19.1 types predate this component.
type ViewTransitionProps = {
  name: string;
  default: string;
  share: string;
  enter: string;
  exit: string;
  children: React.ReactNode;
};
const ViewTransition = (React as typeof React & {
  ViewTransition?: React.ComponentType<ViewTransitionProps>;
}).ViewTransition;

export default function PageTransition({ children }: { children: React.ReactNode }) {
  if (!ViewTransition) return children;

  return (
    <ViewTransition name="portfolio-page" default="none" share="page-fade" enter="page-fade" exit="page-fade">
      <div>{children}</div>
    </ViewTransition>
  );
}
