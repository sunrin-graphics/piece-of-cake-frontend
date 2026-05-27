import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import { AnimatePresence, motion } from 'framer-motion';
import { FileText, ImageOff } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Skeleton } from '@/components/ui/Skeleton';
import { Typography } from '@/components/ui/Typography';
import type { ArtworkListItem } from '@/pages/Artworks/data';

type ArtworkListProps = {
  items: ArtworkListItem[];
};

function ArtworkRow({ artwork }: {
  artwork: ArtworkListItem;
}) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <div
      className={s.row}
      style={{ backgroundColor: isHovered
        ? colorVars.brand.cherishCherry
        : colorVars.static.white }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => void navigate(`/works/${artwork.id}`)}
    >
      <div className={s.rowGrid}>
        <Typography
          variant='body.default'
          color={isHovered ? colorVars.grayscale[100] : colorVars.grayscale[6]}
        >
          {artwork.name}
        </Typography>

        <Typography
          variant='body.default'
          color={isHovered ? colorVars.static.white : colorVars.grayscale[50]}
          className={s.ingredientsCell}
        >
          {artwork.ingredients}
        </Typography>

        <Typography
          variant='body.default'
          color={isHovered ? colorVars.static.white : colorVars.grayscale[50]}
          className={s.designersCell}
        >
          {artwork.designers}
        </Typography>
      </div>

      <AnimatePresence initial={false}>
        {isHovered && (
          <motion.div
            key='preview'
            style={{ overflow: 'hidden' }}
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
              height: {
                duration: 0.4,
                ease: [
                  0.25, 0.46, 0.45, 0.94,
                ],
              },
              opacity: { duration: 0.2 },
            }}
          >
            <div className={s.previewWrap}>
              {artwork.previewType == null
                ? (
                  <div className={s.documentPreview}>
                    <ImageOff
                      aria-hidden
                      color={colorVars.grayscale[50]}
                      size={32}
                    />

                    <Typography
                      variant='body.default'
                      color={colorVars.grayscale[38]}
                    >
                      사진이 없습니다.
                    </Typography>
                  </div>
                )
                : artwork.previewType === 'document'
                ? (
                  <div className={s.documentPreview}>
                    <FileText
                      aria-hidden
                      color={colorVars.grayscale[50]}
                      size={32}
                    />

                    <Typography
                      variant='body.default'
                      color={colorVars.grayscale[38]}
                    >
                      문서 파일입니다.
                    </Typography>
                  </div>
                )
                : imageState !== 'error'
                  ? (
                    <div
                      style={{
                        position: 'relative', width: 320, height: 200,
                      }}
                    >
                      {imageState === 'loading' && (
                        <div
                          style={{
                            position: 'absolute', inset: 0,
                          }}
                        >
                          <Skeleton
                            width={320}
                            height={200}
                          />
                        </div>
                      )}

                      <img
                        alt={artwork.name}
                        className={s.previewImage}
                        src={artwork.previewUrl}
                        style={{
                          opacity: imageState === 'loaded' ? 1 : 0,
                          transition: 'opacity 0.2s ease',
                        }}
                        onLoad={() => setImageState('loaded')}
                        onError={() => setImageState('error')}
                      />
                    </div>
                  )
                  : (
                    <div className={s.documentPreview}>
                      <ImageOff
                        aria-hidden
                        color={colorVars.grayscale[50]}
                        size={32}
                      />

                      <Typography
                        variant='body.default'
                        color={colorVars.grayscale[38]}
                      >
                        사진이 없습니다.
                      </Typography>
                    </div>
                  )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ArtworkList({ items }: ArtworkListProps) {
  return (
    <div className={s.list}>
      <div className={s.header}>
        <div className={s.headerGrid}>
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
      </div>

      {items.map(artwork => (
        <ArtworkRow
          key={artwork.id}
          artwork={artwork}
        />
      ))}
    </div>
  );
}
