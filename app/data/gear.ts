export interface HardwarePart {
  readonly label: string
  readonly value: string
}

export interface DeskRow {
  readonly category: string
  readonly primary: string
  readonly secondary?: string
}

export interface SoftwareTool {
  readonly role: string
  readonly name: string
}

export const primaryLaptop = {
  name: 'MacBook Air M4 13″',
  summary: 'Main development machine · Apple M4 · 24 GB RAM',
} as const

export const workstationTitle = 'NCASE M2 desktop workstation'

export const workstationParts: readonly HardwarePart[] = [
  { label: 'CPU', value: 'AMD Ryzen 9700X' },
  { label: 'GPU', value: 'Inno3D RTX 3090' },
  { label: 'Memory', value: 'Corsair DDR5 64 GB' },
  { label: 'Board', value: 'ASUS TUF B650M-Plus' },
  { label: 'Cooling', value: 'Noctua NH-D12L + NF-A12x25' },
  { label: 'Power', value: 'CoolerMaster V SFX 1300W' },
  { label: 'Primary SSD', value: 'Lexar NM790 4 TB' },
  { label: 'Secondary SSD', value: 'Crucial P3 Plus 1 TB' },
] as const

export const deskRows: readonly DeskRow[] = [
  {
    category: 'Displays',
    primary: 'Samsung Odyssey OLED G6 (27″, 360 Hz)',
    secondary: 'Asus TUF Gaming VG27AQ (27″ IPS, 165 Hz)',
  },
  {
    category: 'Input',
    primary: 'Keychron K1 (Gateron Brown)',
    secondary: 'Leopold FC750RBT · Keychron M6 (8K polling)',
  },
  {
    category: 'Audio',
    primary: 'Steinberg UR22C · AKG K240 Mk.II · Rode NT1',
    secondary: 'Apple AirPods 4 · KZ ZS10 Pro',
  },
  {
    category: 'Desk',
    primary: 'Ultradesk UPLIFT Black',
    secondary: 'Electric sit/stand frame',
  },
] as const

export const software: readonly SoftwareTool[] = [
  { role: 'IDE & editor', name: 'WebStorm · VS Code' },
  { role: 'Terminal', name: 'Ghostty' },
  { role: 'AI coding', name: 'Claude Code' },
  { role: 'Browsers', name: 'Brave · Chrome' },
  { role: 'Launcher', name: 'Raycast' },
  { role: 'Notes', name: 'Obsidian' },
] as const
