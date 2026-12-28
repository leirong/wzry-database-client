import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

export interface HeroPowerResponse {
  code: number;
  area_id?: API.HeroPowerAreaId;
  update_time?: string;
  data: API.HeroPower[];
}

export interface HeroPowerDetailResponse {
  code: number;
  area_id?: API.HeroPowerAreaId;
  hero_id?: number;
  hero_name?: string;
  top1_score?: number;
  top10_score?: number;
  top100_score?: number;
  top1_player?: API.HeroPowerPlayer;
  update_time?: string;
  data: API.HeroPowerRankData;
}

/**
 * 拉取指定大区的全英雄国服战力汇总静态 JSON。
 * @param params - 查询条件;`area_id` 为大区编号(1~4),直接拼进静态 JSON 文件路径。
 * @param options - 透传给底层 request 的额外配置,可选。
 * @returns 响应体,`data` 为该大区的英雄国服战力汇总数组。
 */
export async function queryHeroPower(
  params: { area_id: API.HeroPowerAreaId },
  options?: { [key: string]: any },
) {
  return request<HeroPowerResponse>(
    `${API_BASE}/hero-power/${params.area_id}.json`,
    {
      method: 'GET',
      skipErrorHandler: true,
      ...(options || {}),
    },
  );
}

/**
 * 按需拉取指定大区、指定英雄的国服前 100 玩家明细静态 JSON。
 * @param params - 查询条件;`area_id` 为大区编号(1~4),`hero_id` 为英雄编号。
 * @param options - 透传给底层 request 的额外配置,可选。
 * @returns 响应体,`data` 为 `/honor/ranklist` 原始 `data` 对象(榜单数组位于 `data.list`)。
 */
export async function queryHeroPowerDetail(
  params: { area_id: API.HeroPowerAreaId; hero_id: number },
  options?: { [key: string]: any },
) {
  return request<HeroPowerDetailResponse>(
    `${API_BASE}/hero-power/${params.area_id}/${params.hero_id}.json`,
    {
      method: 'GET',
      skipErrorHandler: true,
      ...(options || {}),
    },
  );
}
