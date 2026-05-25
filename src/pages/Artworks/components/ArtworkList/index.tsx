import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Typography } from '@/components/ui/Typography';
import type { ArtworkListItem } from '@/pages/Artworks/data';

type ArtworkListProps = {
  items: ArtworkListItem[];
};

function ArtworkRow({
  artwork,
  isExpanded,
  onToggle,
}: {
  artwork: ArtworkListItem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const nameColor = isExpanded ? colorVars.static.white : colorVars.grayscale[6];
  const metaColor = isExpanded ? colorVars.static.white : colorVars.grayscale[38];

  return (
    <div
      className={isExpanded ? `${s.row} ${s.rowExpanded}` : s.row}
    >
      <button
        type='button'
        className={s.rowGrid}
        style={{
          width: '100%',
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
          textAlign: 'left',
        }}
        onClick={onToggle}
      >
        <Typography
          variant='body.default'
          color={nameColor}
        >
          {artwork.name}
        </Typography>

        <Typography
          variant='body.default'
          color={metaColor}
          className={s.ingredientsCell}
        >
          {artwork.ingredients}
        </Typography>

        <Typography
          variant='body.default'
          color={metaColor}
          className={s.designersCell}
        >
          {artwork.designers}
        </Typography>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key='preview'
            className={s.previewWrap}
            initial={{
              height: 0, opacity: 0,
            }}
            animate={{
              height: 'auto', opacity: 1,
            }}
            exit={{
              height: 0, opacity: 0,
            }}
            transition={{
              duration: 0.3,
              ease: [
                0.25, 0.46, 0.45, 0.94,
              ],
            }}
          >
            <img
              alt={artwork.name}
              className={s.previewImage}
              src={artwork.previewUrl}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ArtworkList({ items }: ArtworkListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className={s.list}>
      <div className={s.header}>
        <Typography
          variant='body.default'
          color={colorVars.static.white}
        >
          작품 이름
        </Typography>

        <Typography
          variant='body.default'
          color={colorVars.static.white}
          className={s.ingredientsCell}
        >
          첨가 성분
        </Typography>

        <Typography
          variant='body.default'
          color={colorVars.static.white}
          className={s.designersCell}
        >
          디자이너
        </Typography>
      </div>

      {items.map(artwork => (
        <ArtworkRow
          key={artwork.id}
          artwork={artwork}
          isExpanded={expandedId === artwork.id}
          onToggle={() => {
            setExpandedId(expandedId === artwork.id ? null : artwork.id);
          }}
        />
      ))}
    </div>
  );
}
