import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

export interface HeroPowerResponse {
  code: number;
  area_id?: API.HeroPowerAreaId;
  update_time?: string;
  data: API.HeroPower[];
}

/**
 * 拉取指定大区的全英雄国服战力排行榜静态 JSON。
 * @param params - 查询条件;`area_id` 为大区编号(1~4),直接拼进静态 JSON 文件路径。
 * @param options - 透传给底层 request 的额外配置,可选。
 * @returns 响应体,`data` 为该大区的英雄国服战力数组。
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
