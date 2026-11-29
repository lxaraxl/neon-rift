const miniatureSource = (() => {
  const heroes = new Set([
    'aurielle', 'lunelle', 'chrono',
    'astra', 'bastion', 'cipher', 'glitch', 'grom', 'kairos', 'lyra', 'mila',
    'murr', 'nyx', 'phoenix', 'pixel', 'pyro', 'rain', 'raven', 'scrap',
    'silas', 'sol', 'tesla', 'veira', 'volta', 'zhar',
  ]);
  return (hero, view = 'front') => heroes.has(hero) ? `art/miniatures/${hero}-${view}.webp${hero==='raven'?'?v=raven3':''}` : null;
})();
