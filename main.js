// Fit each hero line to the lockup width where CSS text-fit is not supported yet (Firefox, Safari).
if (!CSS.supports('text-fit', 'grow per-line-all')) {
  const fit = lockup => {
    const lines = [...lockup.querySelectorAll(':scope > span')];
    for (const line of lines) line.style.removeProperty('--text-fit-scale');
    const scales = lines.map(line => lockup.clientWidth / line.offsetWidth);
    lines.forEach((line, i) => line.style.setProperty('--text-fit-scale', scales[i]));
  };
  for (const lockup of document.querySelectorAll('[data-fit]')) {
    new ResizeObserver(() => fit(lockup)).observe(lockup);
    document.fonts.ready.then(() => fit(lockup));
  }
}
