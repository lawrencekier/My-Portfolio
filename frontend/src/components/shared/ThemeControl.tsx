import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeProvider';

const choices = [
  { value: 'light', label: 'Light theme', Icon: Sun },
  { value: 'dark', label: 'Dark theme', Icon: Moon },
  { value: 'system', label: 'System theme', Icon: Monitor },
] as const;

export function ThemeControl() {
  const { preference, setPreference } = useTheme();
  return (
    <div className="theme-control" role="group" aria-label="Color theme">
      {choices.map(({ value, label, Icon }) => (
        <button key={value} type="button" aria-label={label} title={label}
          aria-pressed={preference === value} onClick={() => setPreference(value)}>
          <Icon size={16} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
