import { Clients } from './components/Clients';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marlim } from './components/Marlim';
import { NextSteps } from './components/NextSteps';
import { Platform } from './components/Platform';
import { Problem } from './components/Problem';
import { Proposal } from './components/Proposal';
import { Solution } from './components/Solution';
import { CTA_URL } from './lib/config';

export default function App() {
  return (
    <div className="page">
      <Header ctaHref={CTA_URL} />
      <main>
        <Hero ctaHref={CTA_URL} />
        <Marlim />
        <Clients />
        <Problem />
        <Solution />
        <Platform />
        <Proposal />
        <NextSteps />
      </main>
    </div>
  );
}
