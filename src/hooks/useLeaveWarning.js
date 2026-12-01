import { useEffect } from "react";
import { useBlocker } from "react-router";

const MESSAGE = "Changes you made will be lost. Do you want to leave this test?";

/**
 * While `active` is true, intercepts in-app / browser back navigation and
 * shows the native browser confirm dialog (no custom modal).
 * Reload / tab close is handled separately by the `beforeunload` listeners.
 */
export function useLeaveWarning(active) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      active && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (blocker.state !== "blocked") return;
    if (window.confirm(MESSAGE)) {
      blocker.proceed();
    } else {
      blocker.reset();
    }
  }, [blocker]);
}
