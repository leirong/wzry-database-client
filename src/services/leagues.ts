import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

export async function queryLeagues(
  params?: {},
  options?: { [key: string]: any },
) {
  return request<{ code: number; data: API.League[] }>(
    `${API_BASE}/leagues.json`,
    {
      method: 'GET',
      params: {
        ...params,
      },
      ...(options || {}),
    },
  );
}
