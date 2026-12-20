import './globals.css';
import { DemoProvider } from '@/state/DemoProvider';
import { DemoAuth } from '@/components/DemoAuth';
export const metadata = { title: 'TechQuiz — Think. Solve. Compete.', description: 'A three-round technology quiz prototype with simulated data.' };
export default function Layout({children}: {children: React.ReactNode}) { return <html lang="en"><body><DemoProvider><DemoAuth>{children}</DemoAuth></DemoProvider></body></html>; }
