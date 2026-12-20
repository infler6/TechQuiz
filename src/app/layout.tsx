import './globals.css';
import { DemoProvider } from '@/state/DemoProvider';
export const metadata = { title: 'TechQuiz — Think. Solve. Compete.', description: 'A three-round technology quiz prototype with simulated data.' };
export default function Layout({children}: {children: React.ReactNode}) { return <html lang="en"><body><DemoProvider>{children}</DemoProvider></body></html>; }
