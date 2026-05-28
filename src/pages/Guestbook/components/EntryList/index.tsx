import * as s from '../../page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { type ReactNode, useEffect, useState } from 'react';
import type { GuestbookEntry } from '@/api/guestbook/schema';
import { Typography } from '@/components/ui/Typography';
import { formatEntryNumber } from '@/pages/Guestbook/data';

const REVEAL_DELAY_MS = 360;
const LAYOUT_DURATION = 0.4;
const REVEAL_DURATION = 0.34;

const LAYOUT_EASE = [
  0.25, 0.46, 0.45, 0.94,
] as const;

const REVEAL_EASE = [
  0.16, 1, 0.3, 1,
] as const;

function ReceiptText({ children, className }: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Typography
      variant='body.default'
      color={colorVars.grayscale[6]}
      className={className}
    >
      {children}
    </Typography>
  );
}

interface GuestbookEntryListProps {
  entries: GuestbookEntry[];
  recentEntryId: string | null;
  onAddClick: () => void;
}

export function GuestbookEntryList({
  entries,
  recentEntryId,
  onAddClick,
}: GuestbookEntryListProps) {
  const [revealedEntryId, setRevealedEntryId] = useState<string | null>(null);

  useEffect(() => {
    if (recentEntryId == null) {
      setRevealedEntryId(null);

      return;
    }

    setRevealedEntryId(null);

    const timer = window.setTimeout(() => {
      setRevealedEntryId(recentEntryId);
    }, REVEAL_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [recentEntryId]);

  return (
    <LayoutGroup>
      <div className={s.tableBody}>
        <div className={s.tableRow}>
          <ReceiptText>000</ReceiptText>

          <div className={s.contentCell}>
            <button
              className={s.addEntryButton}
              type='button'
              onClick={onAddClick}
            >
              <Typography
                as='span'
                variant='body.default'
                color={colorVars.brand.cherishCherry}
              >
                방명록 추가하기 +
              </Typography>
            </button>
          </div>

          <div
            aria-hidden
            className={s.authorCell}
          />
        </div>

        <AnimatePresence initial={false}>
          {entries.map((entry, index) => {
            const isNew = entry.id === recentEntryId;
            const isRevealed = !isNew || revealedEntryId === entry.id;

            return (
              <motion.div
                key={entry.id}
                layout={isNew ? false : 'position'}
                className={s.tableRow}
                initial={false}
                animate={{
                  opacity: isRevealed ? 1 : 0,
                  y: isRevealed ? 0 : (isNew ? -8 : 0),
                }}
                transition={{
                  layout: {
                    duration: LAYOUT_DURATION,
                    ease: LAYOUT_EASE,
                  },
                  opacity: {
                    duration: isNew ? REVEAL_DURATION : 0,
                    ease: REVEAL_EASE,
                  },
                  y: {
                    duration: isNew ? REVEAL_DURATION : 0,
                    ease: REVEAL_EASE,
                  },
                }}
              >
                <ReceiptText>{formatEntryNumber(index)}</ReceiptText>

                <div className={s.contentCell}>
                  <ReceiptText>{entry.content}</ReceiptText>
                </div>

                <div className={s.authorCell}>
                  <ReceiptText>{entry.nickname}</ReceiptText>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
