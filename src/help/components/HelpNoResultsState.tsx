import { Center, Stack, Text, Anchor as MantineAnchor } from '@mantine/core'
import { Link } from 'react-router'
import { PENDO_IDS } from '../../pendo/PENDO_IDS'
import type { HelpArticle } from '../types'

/**
 * HelpNoResultsState — compact in-flow no-results state for the Help search.
 *
 * Mirrors src/tasks/components/FilteredEmptyState.tsx verbatim shape.
 * Uses `py="xl"` (compact in-flow placement) NOT `mih={400}` (full-page hero).
 * Also lists a few suggested articles so the visitor has a next step besides
 * clearing the search.
 */

export type HelpNoResultsStateProps = {
  query: string
  onClear: () => void
  suggestions: readonly HelpArticle[]
}

export function HelpNoResultsState({
  query,
  onClear,
  suggestions,
}: HelpNoResultsStateProps): React.JSX.Element {
  return (
    <Center py="xl" data-pendo-id={PENDO_IDS.help.noResults.container}>
      <Stack align="center" gap="sm">
        <Text c="dimmed" ta="center">
          No articles match &quot;{query}&quot;. Try a different keyword.
        </Text>
        {/*
         * S3 polymorphic-Anchor exception: raw Mantine Anchor with
         * component="button" and explicit data-pendo-id because the Halo
         * Anchor wrapper does not expose polymorphic `component` typing.
         * Value still flows from PENDO_IDS — no hand-typed string.
         * Mirrors FilteredEmptyState.tsx lines 27-32 precedent.
         */}
        <MantineAnchor
          component="button"
          type="button"
          size="sm"
          data-pendo-id={PENDO_IDS.help.noResults.clearLink}
          onClick={onClear}
        >
          Clear search
        </MantineAnchor>
        {suggestions.length > 0 && (
          <Stack gap="sm" mt="md">
            <Text size="sm" tt="uppercase" c="dimmed" fw={500} ta="center">
              Suggested articles
            </Text>
            {suggestions.map((article) => (
              /*
               * S3 polymorphic-Anchor exception: raw Mantine Anchor with
               * component={Link} integrates with React Router. Mirrors
               * HelpList.tsx. Dynamic data-pendo-article-slug is MANDATORY
               * (CLAUDE.md dynamic-list parameterization rule).
               */
              <MantineAnchor
                key={article.id}
                component={Link}
                to={`/app/help/${article.slug}`}
                size="sm"
                ta="center"
                data-pendo-id={PENDO_IDS.help.noResults.suggestedArticle}
                data-pendo-article-slug={article.slug}
              >
                {article.title}
              </MantineAnchor>
            ))}
          </Stack>
        )}
      </Stack>
    </Center>
  )
}
