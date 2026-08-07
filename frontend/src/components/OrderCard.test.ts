import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import OrderCard from './OrderCard.vue';
import { i18n } from '../i18n';
import type { Order } from '../types';

const order: Order = {
  id: 1,
  title: 'Прихід №1 — Офісна техніка',
  description: null,
  createdAt: '2026-05-10T09:00:00Z',
  warehouseLat: null,
  warehouseLng: null,
  products: [{ id: 1 } as Order['products'][number], { id: 2 } as Order['products'][number]],
  totals: { UAH: 8200, USD: 200 },
};

const mountCard = (overrides: Partial<{ isExpanded: boolean; compact: boolean }> = {}) =>
  mount(OrderCard, {
    props: { order, isExpanded: false, compact: false, ...overrides },
    global: { plugins: [i18n] },
  });

describe('OrderCard', () => {
  it('renders the order title and product count', () => {
    const wrapper = mountCard();
    expect(wrapper.text()).toContain('Прихід №1 — Офісна техніка');
    expect(wrapper.get('.order-row__count-number').text()).toBe('2');
  });

  it('emits select with the order id when clicked', async () => {
    const wrapper = mountCard();
    await wrapper.get('.order-row').trigger('click');
    expect(wrapper.emitted('select')).toEqual([[1]]);
  });

  it('emits delete with the order id when the delete button is clicked', async () => {
    const wrapper = mountCard();
    await wrapper.get('.order-row__delete').trigger('click');
    expect(wrapper.emitted('delete')).toEqual([[1]]);
    // deleting must not also trigger select (click.stop on the button)
    expect(wrapper.emitted('select')).toBeUndefined();
  });

  it('hides title, totals and the delete button in compact mode', () => {
    const wrapper = mountCard({ compact: true });
    expect(wrapper.find('.order-row__title').exists()).toBe(false);
    expect(wrapper.find('.order-row__totals').exists()).toBe(false);
    expect(wrapper.find('.order-row__delete').exists()).toBe(false);
  });
});
