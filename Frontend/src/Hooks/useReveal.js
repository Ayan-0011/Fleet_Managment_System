import { useEffect } from "react";

// Adds "in" class to every .rv element when it scrolls into view.
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            const t = e.target;
            setTimeout(() => t.classList.add("done"), 1300); // drop stagger delay so hovers feel instant
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}