import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

export async function queryHeroData(
  params: { league_id: string },
  options?: { [key: string]: any },
) {
  return request<{ code: number; data: API.HeroData[] }>(
    `${API_BASE}/hero-data/${params.league_id}.json`,
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}
