import { Card, Stack, Text, Title } from '@mantine/core'
import { PENDO_IDS } from '../../../pendo/PENDO_IDS'

export function AboutPage(): React.JSX.Element {
  return (
    <Stack gap="lg" data-pendo-id={PENDO_IDS.about.container}>
      <Title order={2}>About Halo</Title>
      <Card withBorder padding="lg" radius="md">
        <Stack gap="sm">
          <Title order={4}>What is Halo?</Title>
          <Text>
            Halo is a demo project and task management app. It has sign-up, a dashboard, task lists,
            reports, team management, settings, and a help center, so it feels like a real SaaS product.
          </Text>
        </Stack>
      </Card>
      <Card withBorder padding="lg" radius="md">
        <Stack gap="sm">
          <Title order={4}>What is it for?</Title>
          <Text>
            Halo gives you a safe place to try Pendo end to end, including analytics, track events,
            funnels, guides, and Session Replay.
          </Text>
        </Stack>
      </Card>
      <Card withBorder padding="lg" radius="md">
        <Stack gap="sm">
          <Title order={4}>Where does my data live?</Title>
          <Text>
            All data in Halo is made up and stays in your browser. Nothing is sent to a server.
          </Text>
        </Stack>
      </Card>
    </Stack>
  )
}
