import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

export async function queryItems(
  params?: {},
  options?: { [key: string]: any },
) {
  return request<{ code: number; data: API.Item[] }>(
    `${API_BASE}/items.json`,
    {
      method: 'GET',
      params: {
        ...params,
      },
      ...(options || {}),
    },
  );
}
