import { VStack } from '@/components/layout/Stack';

export function AboutPage() {
  return (
    <VStack
      align='center'
      fullWidth='full'
      justify='center'
      padding={24}
      spacing={16}
    >
      <h1>About</h1>
      <p>Stack layout components demo</p>
    </VStack>
  );
}
