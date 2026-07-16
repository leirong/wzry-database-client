import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

export async function queryHeros(
  params?: {},
  options?: { [key: string]: any },
) {
  return request<{ code: number; data: API.Hero[] }>(
    `${API_BASE}/heros.json`,
    {
      method: 'GET',
      params: {
        ...params,
      },
      ...(options || {}),
    },
  );
}
