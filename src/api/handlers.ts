import { http, HttpResponse, delay } from 'msw';
import { kpis, revenueTrend, activities } from '@/mock/overview';
import { reps } from '@/mock/reps';
import { deals } from '@/mock/deals';

export const handlers = [
  // Overview
  http.get('/api/kpis', async () => {
    await delay(300);
    return HttpResponse.json(kpis);
  }),

  http.get('/api/revenue', async () => {
    await delay(300);
    return HttpResponse.json(revenueTrend);
  }),

  http.get('/api/activity', async () => {
    await delay(300);
    return HttpResponse.json(activities);
  }),

  // Team
  http.get('/api/reps', async () => {
    await delay(300);
    return HttpResponse.json(reps);
  }),

  http.get('/api/reps/:id', async ({ params }) => {
    await delay(200);
    const rep = reps.find((r) => r.id === params.id);
    if (!rep) {
      return HttpResponse.json({ error: 'Rep not found' }, { status: 404 });
    }
    return HttpResponse.json(rep);
  }),

  // Deals
  http.get('/api/deals', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const stage = url.searchParams.get('stage');
    const repId = url.searchParams.get('repId');

    let filtered = [...deals];
    if (stage) {
      filtered = filtered.filter((d) => d.stage === stage);
    }
    if (repId) {
      filtered = filtered.filter((d) => d.repId === repId);
    }

    return HttpResponse.json(filtered);
  }),

  http.get('/api/deals/:id', async ({ params }) => {
    await delay(200);
    const deal = deals.find((d) => d.id === params.id);
    if (!deal) {
      return HttpResponse.json({ error: 'Deal not found' }, { status: 404 });
    }
    return HttpResponse.json(deal);
  }),
];
