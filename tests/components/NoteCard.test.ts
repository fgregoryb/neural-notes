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

  it('falls back to "Sem título" when the title is empty', () => {
    const wrapper = mount(NoteCard, {
      props: { note: makeNote({ title: '' }), selected: false },
    })
    expect(wrapper.text()).toContain('Sem título')
  })

  it('renders at most 3 tags', () => {
    const wrapper = mount(NoteCard, {
      props: {
        note: makeNote({ tags: ['um', 'dois', 'tres', 'quatro', 'cinco'] }),
        selected: false,
      },
    })
    const text = wrapper.text()
    expect(text).toContain('#um')
    expect(text).toContain('#dois')
    expect(text).toContain('#tres')
    expect(text).not.toContain('#quatro')
    expect(text).not.toContain('#cinco')
  })

  it('emits select with the note id on click', async () => {
    const wrapper = mount(NoteCard, {
      props: { note: makeNote({ id: 'abc-123' }), selected: false },
    })
    await wrapper.trigger('click')
    expect(wrapper.emitted('select')).toEqual([['abc-123']])
  })
})
