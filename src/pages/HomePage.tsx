import { DStack, HStack, VStack } from '@/components/layout/Stack';

export function HomePage() {
  return (
    <VStack
      align='center'
      fullWidth='full'
      justify='center'
      padding={{
        mobile: 16, desktop: 32,
      }}
      spacing={{
        mobile: 12, desktop: 20,
      }}
    >
      <h1>Home</h1>

      <HStack spacing={12}>
        <span>Left</span>
        <span>Center</span>
        <span>Right</span>
      </HStack>

      <DStack
        fullWidth='full'
        justify='between'
        padding={[12, 24]}
        spacing={{
          mobile: 8, desktop: 16,
        }}
      >
        <span>Item A</span>
        <span>Item B</span>
        <span>Item C</span>
      </DStack>
    </VStack>
  );
}
