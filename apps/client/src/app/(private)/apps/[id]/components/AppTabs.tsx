import clsx from 'clsx';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useRef, useState } from 'react';
import { tabsList } from '../helpers';

export const AppTabs = () => {
  const params = useParams();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab');
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(true);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const router = useRouter();

  const scroll = (direction: 'left' | 'right') => {
    const el = document.getElementById(
      direction === 'right' ? 'tabs-last-tab' : 'tabs-first-tab',
    );
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="relative grid h-12 w-full items-center justify-start rounded-md bg-muted p-1 text-muted-foreground"
      role="tablist"
      tabIndex={0}
    >
      <div className="relative flex min-w-0 overflow-hidden whitespace-nowrap">
        <div className="no-scrollbar h-full w-full overflow-scroll rounded-[inherit]">
          <div style={{ minWidth: 'fit-content' }}>
            <div className="flex gap-1">
              <div
                ref={containerRef}
                className="no-scrollbar h-full w-full overflow-x-auto scroll-smooth whitespace-nowrap"
              >
                <div className="flex min-w-max gap-2">
                  {Object.entries(tabsList).map(([key, value], index, array) => (
                    <button
                      id={clsx(
                        index === 0 && 'tabs-first-tab',
                        index === array.length - 1 && 'tabs-last-tab',
                      )}
                      onClick={() => {
                        router.replace(
                          `${window.location.pathname}?tab=${key}`,
                        );
                      }}
                      key={index}
                      type="button"
                      role="tab"
                      tabIndex={-1}
                      className={clsx(
                        'inline-flex cursor-pointer items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                        key === tab &&
                          'bg-background text-foreground shadow-sm',
                      )}
                    >
                      {value.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Fragment>
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="from-muted0 absolute left-0 z-10 inline-flex h-full w-10 cursor-pointer items-center justify-center rounded-md bg-gradient-to-l to-transparent text-sm font-medium whitespace-nowrap opacity-0 ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 max-md:hidden"
          >
            <svg
              className="lucide lucide-chevron-right h-4 w-4 rotate-180"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        )}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="from-muted0 absolute right-0 z-10 inline-flex h-full w-10 cursor-pointer items-center justify-center rounded-md bg-gradient-to-l to-transparent text-sm font-medium whitespace-nowrap opacity-0 ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 max-md:hidden"
          >
            <svg
              className="lucide lucide-chevron-right h-4 w-4"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        )}
      </Fragment>
    </div>
  );
};
