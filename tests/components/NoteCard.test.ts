import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NoteCard from '~/components/NoteCard.vue'
import type { Note } from '~/types'

function makeNote(overrides: Partial<Note> = {}): Note {
  return {
    id: 'note-1',
    user_id: 'user-1',
    title: 'Minha nota',
    content: 'Um pensamento qualquer sobre o mundo.',
    tags: [],
    context: 'personal',
    source: 'manual',
    created_at: '2026-06-01T12:00:00.000Z',
    updated_at: '2026-06-10T12:00:00.000Z',
    ...overrides,
  }
}

describe('NoteCard', () => {
  it('renders the note title', () => {
    const wrapper = mount(NoteCard, {
      props: { note: makeNote({ title: 'Minha nota' }), selected: false },
    })
    expect(wrapper.text()).toContain('Minha nota')
  })

  it('falls back to "Untitled thought" when the title is empty', () => {
    const wrapper = mount(NoteCard, {
      props: { note: makeNote({ title: '' }), selected: false },
    })
    expect(wrapper.text()).toContain('Untitled thought')
  })

  it('renders the snippet but not tags (prototype card layout)', () => {
    const wrapper = mount(NoteCard, {
      props: {
        note: makeNote({ content: 'Um pensamento.', tags: ['um', 'dois'] }),
        selected: false,
      },
    })
    const text = wrapper.text()
    expect(text).toContain('Um pensamento.')
    // the prototype note card shows dot + title + date + snippet only — no tags
    expect(text).not.toContain('#um')
  })

  it('emits select with the note id on click', async () => {
    const wrapper = mount(NoteCard, {
      props: { note: makeNote({ id: 'abc-123' }), selected: false },
    })
    await wrapper.trigger('click')
    expect(wrapper.emitted('select')).toEqual([['abc-123']])
  })
})
