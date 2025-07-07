import { useLayoutEffect, useState } from "react";

export default function useContainerSize(
  containerRef: React.RefObject<HTMLElement | null>
) {
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    resizeObserver.observe(target);
    return () => resizeObserver.disconnect();
  }, [containerRef]);

  return containerSize;
}
