import { useEffect } from "react";

/**
 * Tracks the pointer over any `.btn` element or any element with
 * `data-pointer-dots`, and writes the pointer position into `--mx` / `--my`.
 * The CSS uses these values to light up a dot pattern around the cursor.
 * Renders nothing.
 */
export function PointerDots() {
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const host = target.closest(".btn, [data-pointer-dots]");
      if (!(host instanceof HTMLElement)) return;

      const rect = host.getBoundingClientRect();
      host.style.setProperty("--mx", `${Math.round(event.clientX - rect.left)}px`);
      host.style.setProperty("--my", `${Math.round(event.clientY - rect.top)}px`);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => document.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return null;
}
