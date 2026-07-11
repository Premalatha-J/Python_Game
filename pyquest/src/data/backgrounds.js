export const BACKGROUNDS = [
  {
    id: 'neon-grid',
    name: 'Neon Grid',
    style: {
      backgroundColor: '#0f0c29',
      backgroundImage:
        'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%), repeating-linear-gradient(0deg, rgba(232,121,249,0.08) 0px, rgba(232,121,249,0.08) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(34,211,238,0.08) 0px, rgba(34,211,238,0.08) 1px, transparent 1px, transparent 40px)',
      backgroundBlendMode: 'normal, screen, screen',
    },
  },
  {
    id: 'space-coder',
    name: 'Space Coder',
    style: {
      backgroundColor: '#020617',
      backgroundImage:
        'radial-gradient(circle at 20% 20%, rgba(99,102,241,0.35), transparent 40%), radial-gradient(circle at 80% 60%, rgba(168,85,247,0.3), transparent 45%), radial-gradient(circle at 50% 90%, rgba(56,189,248,0.25), transparent 40%), linear-gradient(180deg, #020617 0%, #0b1026 100%)',
    },
  },
  {
    id: 'sunset-gradient',
    name: 'Sunset Gradient',
    style: {
      backgroundImage: 'linear-gradient(160deg, #1e1b4b 0%, #7c2d92 45%, #f97316 100%)',
    },
  },
  {
    id: 'cyber-green',
    name: 'Cyber Green',
    style: {
      backgroundColor: '#031a12',
      backgroundImage:
        'linear-gradient(160deg, #031a12 0%, #06281a 50%, #04140d 100%), radial-gradient(circle at 70% 30%, rgba(74,222,128,0.25), transparent 45%)',
    },
  },
  {
    id: 'retro-arcade',
    name: 'Retro Arcade',
    style: {
      backgroundImage: 'linear-gradient(135deg, #1a0933 0%, #4c1d95 40%, #db2777 80%, #f59e0b 100%)',
    },
  },
  {
    id: 'aurora',
    name: 'Aurora',
    style: {
      backgroundColor: '#04121a',
      backgroundImage:
        'linear-gradient(160deg, #04121a 0%, #062a2e 100%), radial-gradient(circle at 30% 20%, rgba(45,212,191,0.3), transparent 45%), radial-gradient(circle at 75% 70%, rgba(129,140,248,0.28), transparent 45%)',
    },
  },
]

export function getBackgroundById(id) {
  return BACKGROUNDS.find((bg) => bg.id === id) || BACKGROUNDS[0]
}
