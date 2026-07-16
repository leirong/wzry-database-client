import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

export async function querySummoners(
  params?: {},
  options?: { [key: string]: any },
) {
  return request<{ code: number; data: API.Summoner[] }>(
    `${API_BASE}/summoners.json`,
    {
      method: 'GET',
      params: {
        ...params,
      },
      ...(options || {}),
    },
  );
}
