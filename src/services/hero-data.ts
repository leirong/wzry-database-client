import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

/**
 * 拉取指定赛事的英雄榜单数据(出场率、胜率、BP 等)。
 * @param params - 查询条件;`league_id` 为赛事编号,直接拼进静态 JSON 文件路径。
 * @param options - 透传给底层 request 的额外配置(如自定义 header),可选。
 * @returns 响应体,`data` 为该赛事的英雄数据数组。
 */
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
