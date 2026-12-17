import type { ComponentType } from 'react'
import type { World } from '@/features/theme/themeSlice'

const loaders: Record<World, () => Promise<{ default: ComponentType }>> = {
  book: () => import('./book/BookWorld'),
  editor: () => import('./editor/EditorWorld'),
}

const loaded: Partial<Record<World, ComponentType>> = {}

/**
 * Call before showing a world. React.lazy is not used because it suspends for one render
 * even when the code is ready, and the theme transition would capture that empty page.
 */
export async function loadWorld(world: World) {
  loaded[world] ??= (await loaders[world]()).default
}

export const getWorld = (world: World) => loaded[world]
