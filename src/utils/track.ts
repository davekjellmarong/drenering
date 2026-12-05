// Custom PostHog events. PostHog itself loads from the inline snippet in
// <head> (src/utils/posthogSnippet.ts), which queues calls until the library
// has loaded. Never send names, phone numbers, emails or addresses here: only
// what describes the job or the visit.
type Props = Record<string, string | number | boolean | undefined>;

type PostHogWindow = Window & {
  posthog?: { capture?: (event: string, props?: Props) => void };
};

export function track(event: string, props?: Props) {
  if (typeof window === "undefined") return;
  (window as PostHogWindow).posthog?.capture?.(event, props);
}
