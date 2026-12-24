import React from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is the mohPA community service free?',
    answer:
      'Yes. The mohPA community multiplayer service is free to use. It does not include Medal of Honor: Pacific Assault: you need your own installed copy of the game to connect.',
  },
  {
    question: 'What do I need to play Medal of Honor: Pacific Assault online?',
    answer: (
      <>
        You need an installed copy of Medal of Honor: Pacific Assault updated to v1.2 and a mohPA player account.
        Follow the{' '}
        <a href="https://portal.mohpa.net/setup" className="text-brass-500 dark:text-brass-300 underline hover:text-ink">
          public setup guide
        </a>{' '}
        for the game version and connection steps. Use the installation instructions supplied with your copy of the game for any installation-key requirements.
      </>
    ),
  },
  {
    question: 'What should I do if antivirus software flags a download?',
    answer: (
      <>
        Treat the warning seriously. Tools that modify game files can trigger security alerts, but that alone does not establish that a detection is a false positive.
        Do not disable your protection or run a file you do not trust. Check the download source and the exact detection, and{' '}
        <a href="https://github.com/Appelpitje/mohPA-website/issues" className="text-brass-500 dark:text-brass-300 underline hover:text-ink">
          report the warning for review
        </a>{' '}
        before proceeding.
      </>
    ),
  },
  {
    question: 'Which operating systems can I use?',
    answer: (
      <>
        Compatibility depends on your game installation and operating system. Check the{' '}
        <a href="https://portal.mohpa.net/setup" className="text-brass-500 dark:text-brass-300 underline hover:text-ink">
          setup guide
        </a>{' '}
        before making changes. This site does not guarantee compatibility with every Windows version, Linux configuration, or Steam Deck setup.
      </>
    ),
  },
  {
    question: 'How do I host a dedicated server for my community?',
    answer: (
      <>
        Start with the{' '}
        <a href="https://portal.mohpa.net/setup?tab=dedicated" className="text-brass-500 dark:text-brass-300 underline hover:text-ink">
          dedicated server hosting guide
        </a>{' '}
        for the current requirements and registration steps. Review those instructions for your server environment before installing or changing files.
      </>
    ),
  },
];

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-16 lg:py-24 bg-sand-100 border-b border-sand-300/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-3">
          <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink">
            Pacific Assault Multiplayer FAQ
          </h2>
          <div className="brass-rule" aria-hidden="true" />
          <p className="text-sm sm:text-base text-ink-muted">
            Answers about the community master server, client setup, download verification, and dedicated hosting.
          </p>
        </div>

        <div className="divide-y divide-sand-300/70 border-y border-sand-300/70">
          {FAQ_ITEMS.map((item, idx) => (
            <details key={item.question} open={idx === 0} className="py-5 group">
              <summary className="w-full flex items-center justify-between text-left gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold text-ink group-hover:text-brass-500 dark:group-hover:text-brass-300 transition-colors">
                  {item.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="w-4 h-4 text-brass-500 dark:text-brass-400 transition-transform duration-200 shrink-0 group-open:rotate-180"
                />
              </summary>
              <div className="pt-3.5 pr-8 text-sm text-ink-muted leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
