'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { demoRules } from '@/config/demoRules';
export type Progress = { answers: Record<number, number>; submitted: boolean; elapsed: number; cleared: number; attempts: number; lastClear: number; final: number; exhausted: boolean };
export type State = { team: number; progress: Progress[]; deadline: number; remaining: number; running: boolean; round: number; incidents: number; queue: number[]; open: boolean; slide: number; reveal: number; judged: number[]; cooldown: number };
export const teams = ['Byte Force','Null Pointers','Logic Legends','Stack Squad','Code Collective','Binary Minds','Cloud Nine','Pixel Pioneers','Data Drivers','Syntax Society','Circuit Breakers','Runtime Rebels','Query Crew','Loop League','Kernel Club','Bit Builders'];
export function initial(): State { return { team: 0, progress: teams.map((_, i) => ({ answers: i === 0 ? {} : Object.fromEntries(Array.from({ length: 24 - i }, (_, j) => [j, j % 5 === 0 ? 1 : 0])), submitted: i !== 0, elapsed: 300 + i * 20, cleared: i === 0 ? 0 : Math.max(0, 20 - i * 2), attempts: 0, lastClear: i * 1000, final: 0, exhausted: false })), deadline: 0, remaining: demoRules.duration, running: false, round: 1, incidents: 0, queue: [], open: false, slide: 0, reveal: 0, judged: [], cooldown: 0 }; }
const Context = createContext<{ state: State; set: React.Dispatch<React.SetStateAction<State>>; ready: boolean } | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
 const [state, set] = useState<State>(initial); const [ready, setReady] = useState(false);
 useEffect(() => { try { const saved = localStorage.getItem('techquiz-v1'); if(saved) set(JSON.parse(saved)); } catch {} setReady(true); }, []);
 useEffect(() => { if(ready) localStorage.setItem('techquiz-v1', JSON.stringify(state)); }, [state,ready]);
 return <Context.Provider value={{state,set,ready}}>{children}</Context.Provider>;
}
export function useDemo() { return useContext(Context)!; }
