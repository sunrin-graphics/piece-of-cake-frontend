import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { type ReactNode, useState } from 'react';
import { useGuestbookEntries } from '@/api/guestbook';
import PieceOfCakeLabel from '@/assets/icons/piece-of-cake-label.svg?react';
import Barcode from '@/assets/images/barcode.svg?react';
import { CakeBackground } from '@/components/CakeBackground';
import { VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Typography } from '@/components/ui/Typography';
import { WriteGuestbookModal } from '@/pages/Guestbook/components/WriteModal';
import { countCharacters, countWords, formatEntryNumber } from '@/pages/Guestbook/data';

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

function ReceiptDivider() {
  return (
    <div
      aria-hidden
      className={s.divider}
    />
  );
}

export function GuestbookPage() {
  const { data: entries = [] } = useGuestbookEntries();
  const [modalOpen, setModalOpen] = useState(false);
  const itemCount = entries.length;
  const wordCount = countWords(entries);
  const characterCount = countCharacters(entries);

  return (
    <VStack
      fullWidth
      className={s.page}
    >
      <CakeBackground />
      <Header />

      <VStack
        fullWidth
        className={s.content}
        padding={{
          mobile: 8,
          tablet: 8,
          desktop: [16, 24],
        }}
        spacing={{
          mobile: 8,
          tablet: 12,
          desktop: 16,
        }}
      >
        <section className={s.receipt}>
          <div className={s.receiptBlock}>
            <PieceOfCakeLabel
              aria-label='PIECE OF CAKE!'
              className={s.titleLogo}
              role='img'
            />
          </div>

          <ReceiptDivider />

          <div className={s.receiptBlock}>
            <div className={s.tableHeader}>
              <ReceiptText>순번</ReceiptText>
              <ReceiptText>내용</ReceiptText>
              <ReceiptText className={s.authorCell}>작성자</ReceiptText>
            </div>
          </div>

          <ReceiptDivider />

          {entries.map((entry, index) => (
            <div
              key={entry.id}
              className={s.receiptBlock}
            >
              <div className={s.tableRow}>
                <ReceiptText>{formatEntryNumber(index)}</ReceiptText>
                <ReceiptText>{entry.content}</ReceiptText>
                <ReceiptText className={s.authorCell}>{entry.nickname}</ReceiptText>
              </div>
            </div>
          ))}

          <ReceiptDivider />

          <div className={s.receiptBlock}>
            <div className={s.summaryRow}>
              <ReceiptText>ITEM COUNT :</ReceiptText>
              <ReceiptText>{itemCount.toLocaleString()}</ReceiptText>
            </div>

            <div className={s.summaryRow}>
              <ReceiptText>NUMBER OF WORDS :</ReceiptText>
              <ReceiptText>{wordCount.toLocaleString()}</ReceiptText>
            </div>

            <div className={s.summaryRow}>
              <ReceiptText>NUMBER OF CHARACTERS :</ReceiptText>
              <ReceiptText>{characterCount.toLocaleString()}</ReceiptText>
            </div>
          </div>

          <ReceiptDivider />

          <div className={s.closingReceiptBlock}>
            <div className={s.closingBlock}>
              <Typography
                variant='title.primary'
                color={colorVars.grayscale[6]}
                className={s.closingText}
              >
                ENJOY YOUR PIECE!
              </Typography>

              <Barcode
                aria-hidden
                className={s.barcode}
              />
            </div>
          </div>
        </section>

        <Footer />
      </VStack>

      <button
        aria-label='방명록 작성하기'
        className={s.floatingButton}
        type='button'
        onClick={() => setModalOpen(true)}
      >
        <Typography
          variant='body.default'
          color={colorVars.static.white}
        >
          방명록 작성하기
        </Typography>
      </button>

      {modalOpen && <WriteGuestbookModal onClose={() => setModalOpen(false)} />}
    </VStack>
  );
}
