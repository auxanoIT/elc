function ease(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

// Keep native scrolling. Only the visual layers ease towards the current position.
export function animateCinema(host: HTMLElement) {
  const media = matchMedia(
    "(min-width:761px) and (min-height:540px) and (prefers-reduced-motion:no-preference)",
  );
  const wall = host.querySelector<HTMLElement>(".mosaic")!;
  const grid = wall.querySelector<HTMLElement>(".filmGrid")!;
  const columns = Array.from(grid.children) as HTMLElement[];
  const words = wall.querySelectorAll<HTMLElement>("h2 em");
  const track = host.querySelector<HTMLElement>("#services")!;
  const scenes = Array.from(track.querySelectorAll<HTMLElement>(".chapter"));
  let frame = 0,
    previous = 0,
    position = scrollY;
  function draw(time: number) {
    frame = 0;
    const dt = previous ? Math.min(50, time - previous) : 16;
    previous = time;
    const delta = scrollY - position;
    position +=
      Math.abs(delta) > innerHeight * 1.7
        ? delta
        : delta * (1 - Math.exp(-dt / 85));
    if (Math.abs(scrollY - position) > 0.35)
      frame = requestAnimationFrame(draw);
    else {
      position = scrollY;
      previous = 0;
    }
    const offset = scrollY - position;
    const bounds = wall.getBoundingClientRect();
    const services = track.getBoundingClientRect();
    const height = innerHeight;
    if (bounds.bottom >= 0 && bounds.top <= height) {
      const progress = Math.max(
        0,
        Math.min(1, -(bounds.top + offset) / (bounds.height - height)),
      );
      const reveal = ease(progress / 0.39);
      const travel = ease((progress - 0.22) / 0.78);
      grid.style.transform = "scale(" + (2.33 - 1.33 * reveal) + ")";
      grid.style.opacity = String(1 - 0.95 * ease((progress - 0.76) / 0.24));
      columns.forEach((column, i) => {
        const centre = i === 1;
        const rise = centre
          ? reveal
          : ease((progress - (i === 0 ? 0.13 : 0.18)) / 0.44);
        // Centre the landscape film before it joins the moving columns.
        const filmHeight = Math.min(
          60,
          Math.max(37, (21.2 * innerWidth) / height),
        );
        const y = centre
          ? (60 - filmHeight) / 2 - 14 * rise - 51 * travel
          : 66 - (i === 0 ? 62 : 53) * rise - (i === 0 ? 54 : 68) * travel;
        column.style.transform = "translate3d(0," + y + "vh,0)";
        column.style.opacity = centre ? "1" : String(reveal);
      });
      words.forEach((word, i) => {
        const focus =
          ease((progress - 0.23 - i * 0.019) / 0.13) -
          ease((progress - 0.69 - i * 0.018) / 0.13);
        word.style.opacity = String(focus);
        word.style.filter =
          focus === 1 ? "none" : "blur(" + (1 - focus) * 9 + "px)";
      });
    }
    if (services.top > height && scenes[1].hidden && !scenes[0].hidden) return;
    const step = (services.height - height) / (scenes.length - 1 + 0.46);
    const current = -(services.top + offset) / step;
    scenes.forEach((scene, i) => {
      const distance = current - i;
      const incoming = ease((distance + 0.45) / 0.45);
      const outgoing = ease((distance - 0.55) / 0.45);
      const active = distance >= -0.225 && distance < 0.775;
      scene.inert =
        !active &&
        !(i === 0 && current < 0) &&
        !(i === scenes.length - 1 && current > i);
      const visible =
        (i === 0 || incoming > 0) && (i === scenes.length - 1 || outgoing < 1);
      if (scene.hidden === visible) scene.hidden = !visible;
      if (!visible) return;
      const enter = i === 0 ? ease(-distance * 2.8) : 1 - incoming;
      const leave = i === scenes.length - 1 ? 0 : outgoing;
      scene.style.opacity = String(
        i === 0 ? 1 : ease((incoming - 0.17) / 0.66),
      );
      scene.style.setProperty("--lift", enter * 53 - leave * 56 + "vh");
      scene.style.setProperty("--softness", (enter + leave) ** 2 * 10 + "px");
      scene.style.setProperty(
        "--title-opacity",
        String(1 - ease((enter + leave - 0.36) / 0.49)),
      );
      scene.style.setProperty(
        "--clarity",
        String(1 - ease((enter + leave - 0.12) / 0.64)),
      );
      scene.style.setProperty(
        "--zoom",
        String(1 + enter * 0.09 + leave * 0.04),
      );
      scene.style.setProperty(
        "--drift",
        -5 + 10 * ease(distance + 0.18) + "deg",
      );
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    position = scrollY;
    host.toggleAttribute("data-directed", media.matches);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    if (media.matches) {
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      draw(performance.now());
    } else clear();
  }
  function clear() {
    host.removeAttribute("data-directed");
    for (const el of [grid, ...columns, ...words, ...scenes])
      el.removeAttribute("style");
    scenes.forEach((scene) => {
      scene.hidden = false;
      scene.inert = false;
    });
  }
  media.addEventListener("change", reset);
  reset();
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    media.removeEventListener("change", reset);
    clear();
  };
}
