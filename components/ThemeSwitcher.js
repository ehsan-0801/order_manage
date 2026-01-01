import { useEffect } from 'react';
import { useUIStore } from '@/stores/uiStore';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu';
import { Palette, Sun, Moon, Monitor } from 'lucide-react';

const presets = [
  { id: 'light', label: 'Light', theme: 'default', mode: 'light', color: 'bg-zinc-200' },
  { id: 'dark', label: 'Dark', theme: 'default', mode: 'dark', color: 'bg-zinc-900' },
  { id: 'ocean', label: 'Ocean', theme: 'ocean', mode: 'light', color: 'bg-blue-200' },
  { id: 'ocean-dark', label: 'Ocean Dark', theme: 'ocean', mode: 'dark', color: 'bg-blue-900' },
  { id: 'forest', label: 'Forest', theme: 'forest', mode: 'light', color: 'bg-emerald-200' },
  { id: 'forest-dark', label: 'Forest Dark', theme: 'forest', mode: 'dark', color: 'bg-emerald-900' },
  { id: 'rose', label: 'Rose', theme: 'rose', mode: 'light', color: 'bg-rose-200' },
  { id: 'rose-dark', label: 'Rose Dark', theme: 'rose', mode: 'dark', color: 'bg-rose-900' },
  { id: 'sunset', label: 'Sunset', theme: 'sunset', mode: 'light', color: 'bg-orange-200' },
  { id: 'sunset-dark', label: 'Sunset Dark', theme: 'sunset', mode: 'dark', color: 'bg-orange-900' },
];

export default function ThemeSwitcher() {
  const { theme, setTheme, mode, setMode } = useUIStore();

  useEffect(() => {
    // Apply theme to document body
    const root = document.documentElement;
    if (theme === 'default') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);

  useEffect(() => {
    // Apply mode to document body
    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    
    console.log('ThemeSwitcher: Mode changed to', mode);
    console.log('ThemeSwitcher: System theme is', systemTheme);

    if (mode === 'dark' || (mode === 'system' && systemTheme === 'dark')) {
      root.classList.add('dark');
      console.log('ThemeSwitcher: Added dark class');
    } else {
      root.classList.remove('dark');
      console.log('ThemeSwitcher: Removed dark class');
    }
  }, [mode]);

  const handlePresetSelect = (preset) => {
    setTheme(preset.theme);
    setMode(preset.mode);
  };

  const activePreset = presets.find(p => p.theme === theme && p.mode === mode) || presets[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full w-9 h-9">
          <Palette className="h-4 w-4" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 max-h-[300px] overflow-y-auto">
        <DropdownMenuLabel>Select Theme</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {presets.map((preset) => (
          <DropdownMenuItem 
            key={preset.id} 
            onClick={() => handlePresetSelect(preset)} 
            className="gap-3 cursor-pointer"
          >
            <div className={`w-4 h-4 rounded-full border ${preset.color}`} />
            <span className={activePreset.id === preset.id ? 'font-bold' : ''}>{preset.label}</span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setMode('system')} className="gap-3 cursor-pointer">
          <Monitor className="h-4 w-4" />
          <span className={mode === 'system' ? 'font-bold' : ''}>System Default</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
