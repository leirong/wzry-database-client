import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

/**
 * 拉取全部召唤师技能列表(静态 JSON,无需分页)。
 * @param params - 预留的查询参数,当前静态数据源不生效,可省略。
 * @param options - 透传给底层 request 的额外配置(如自定义 header),可选。
 * @returns 响应体,`data` 为召唤师技能数组。
 */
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
