'use client';

import ThemePicker from '@/theme/theme-picker';
import { useTheme } from '@/theme/theme-provider';

export default function ThemeDock() {
    const { theme, setTheme } = useTheme();
    return <ThemePicker theme={theme} setTheme={setTheme} />;
}