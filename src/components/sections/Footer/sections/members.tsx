import { colorVars } from '@/styles/theme/colors.css';
import { interactive } from '@/styles/interactive.css';

import { Fragment } from 'react';
import { DStack, HStack, VStack } from '@/components/layout/Stack';
import { Separator } from '@/components/ui/Separator';
import { Typography } from '@/components/ui/Typography';

type MemberEntry = {
  role?: string;
  nameList: string[];
};

type MemberSection = {
  title: string;
  href?: string;
  members: MemberEntry[];
};

const members: MemberSection[] = [
  {
    title: '선린인터넷고등학교\n콘텐츠디자인과 졸업전시회',
    href: 'https://www.instagram.com/sunrin.design_exhibit/',
    members: [
      {
        role: '웹 디자인',
        nameList: [
          '박시원', '안하빈', '김유담',
        ],
      },
      {
        role: '웹 개발',
        nameList: ['권지원', '주현명'],
      },
    ],
  },
  {
    title: '제 14회 졸업전시준비위원회',
    members: [
      { nameList: [
        '강승연', '김승호', '김태선', '김태양', '김하람', '김한교', '김래현', '박시현', '신우진', '유나빈', '장우빈', '정수인',
      ] },
    ],
  },
];

function hasRoles(entries: MemberEntry[]) {
  return entries.some(({ role }) => role != null);
}

function MemberNames({ nameList }: {
  nameList: string[];
}) {
  return (
    <Typography
      variant='body.default'
      color={colorVars.grayscale[6]}
    >
      {nameList.join(', ')}
    </Typography>
  );
}

function MemberSectionContent({ entries }: {
  entries: MemberEntry[];
}) {
  if (!hasRoles(entries)) {
    return (
      <MemberNames nameList={entries.flatMap(({ nameList }) => nameList)} />
    );
  }

  return (
    <HStack
      fullWidth
      spacing={16}
    >
      <VStack
        spacing={4}
      >
        {entries.map(({ role }) => role != null && (
          <Typography
            key={role}
            variant='body.default'
            color={colorVars.grayscale[38]}
          >
            {role}
          </Typography>
        ))}
      </VStack>

      <VStack
        spacing={4}
      >
        {entries.map(({ role, nameList }) => (
          <VStack
            key={role ?? nameList.join('-')}
            spacing={2}
          >
            <MemberNames nameList={nameList} />
          </VStack>
        ))}
      </VStack>
    </HStack>
  );
}

export function FooterMembers() {
  return (
    <DStack
      fullWidth
      direction={{
        desktop: 'horizontal', tablet: 'horizontal', mobile: 'vertical',
      }}
    >
      {members.map((section, index) => (
        <Fragment key={section.title}>
          <VStack
            key={section.title}
            fullWidth
            padding={16}
            spacing={4}
          >
            {section.href != null
              ? (
                <a
                  href={section.href}
                  rel='noreferrer'
                  target='_blank'
                  className={interactive}
                  style={{
                    display: 'inline-flex',
                    padding: '4px 6px',
                    borderRadius: 4,
                    textDecoration: 'none',
                  }}
                >
                  <Typography
                    whiteSpace='pre-line'
                    variant='body.accent'
                    color={colorVars.grayscale[6]}
                  >
                    {section.title}
                  </Typography>
                </a>
              )
              : (
                <Typography
                  whiteSpace='pre-line'
                  variant='body.accent'
                  color={colorVars.grayscale[6]}
                >
                  {section.title}
                </Typography>
              )}

            <MemberSectionContent entries={section.members} />
          </VStack>

          {index < members.length - 1 && (
            <Separator
              color={colorVars.static.black}
              direction={{
                desktop: 'vertical',
                tablet: 'vertical',
                mobile: 'horizontal',
              }}
            />
          )}
        </Fragment>
      ))}
    </DStack>
  );
}
