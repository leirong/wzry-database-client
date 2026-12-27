import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

/**
 * 拉取全部装备列表(静态 JSON,无需分页)。
 * @param params - 预留的查询参数,当前静态数据源不生效,可省略。
 * @param options - 透传给底层 request 的额外配置(如自定义 header),可选。
 * @returns 响应体,`data` 为装备数组。
 */
export async function queryItems(
  params?: {},
  options?: { [key: string]: any },
) {
  return request<{ code: number; data: API.Item[] }>(`${API_BASE}/items.json`, {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/**
 * 拉取全部边境突围模式道具列表(静态 JSON,无需分页)。
 * @param params - 预留的查询参数,当前静态数据源不生效,可省略。
 * @param options - 透传给底层 request 的额外配置(如自定义 header),可选。
 * @returns 响应体,`data` 为边境突围模式道具数组。
 */
export async function queryBjtwItems(
  params?: {},
  options?: { [key: string]: any },
) {
  return request<{ code: number; data: API.BjtwItem[] }>(
    `${API_BASE}/bjtw-items.json`,
    {
      method: 'GET',
      params: {
        ...params,
      },
      ...(options || {}),
    },
  );
}
