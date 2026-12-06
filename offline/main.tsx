import { createRoot } from 'react-dom/client';
import { DatedWizard } from '@/components/DatedWizard';
import { getJerusalemDay } from '@/lib/calendar';

createRoot(document.getElementById('app')!).render(<DatedWizard initialDay={getJerusalemDay()} standalone />);
