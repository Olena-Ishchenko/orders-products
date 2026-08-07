import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import TypeFilterSelect from './TypeFilterSelect.vue';
import { i18n } from '../i18n';

const mountSelect = (modelValue = '') =>
  mount(TypeFilterSelect, {
    props: { types: ['Monitors', 'Laptops'], modelValue },
    global: { plugins: [i18n] },
  });

describe('TypeFilterSelect', () => {
  it('renders an "all types" option plus one per type', () => {
    const wrapper = mountSelect();
    const options = wrapper.findAll('option');
    expect(options).toHaveLength(3);
    expect(options[0]!.attributes('value')).toBe('');
  });

  it('translates known type values instead of showing the raw key', () => {
    const wrapper = mountSelect();
    const options = wrapper.findAll('option');
    expect(options[1]!.text()).toBe('Монітори');
    expect(options[2]!.text()).toBe('Ноутбуки');
  });

  it('emits update:modelValue with the raw type when an option is selected', async () => {
    const wrapper = mountSelect();
    await wrapper.get('select').setValue('Laptops');
    expect(wrapper.emitted('update:modelValue')).toEqual([['Laptops']]);
  });

  it('reflects the current modelValue as the selected option', () => {
    const wrapper = mountSelect('Monitors');
    expect((wrapper.get('select').element as HTMLSelectElement).value).toBe('Monitors');
  });
});
