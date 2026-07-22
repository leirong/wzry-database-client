import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

/**
 * 拉取全部赛事列表,用于英雄数据页的赛事筛选下拉框。
 * @param params - 预留的查询参数,当前静态数据源不生效,可省略。
 * @param options - 透传给底层 request 的额外配置(如自定义 header),可选。
 * @returns 响应体,`data` 为赛事数组。
 */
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
