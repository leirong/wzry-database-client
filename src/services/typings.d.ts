/**
 * 后端静态 JSON 数据源(GitHub Pages)返回的实体类型。
 * 均为响应体 `data` 字段里的裸数据结构,字段命名沿用王者荣耀官方接口。
 */
declare namespace API {
  /** 一名英雄的基础信息,用于英雄列表、周免/新手推荐、详情页。 */
  interface Hero {
    /** 英雄编号;既是详情页路由参数,也用于拼官方 CDN 图片地址 `heroimg/{ename}/{ename}.jpg`。 */
    ename: number;
    /** 英雄中文名。 */
    cname: string;
    /** 英雄称号,如"百里守约"对应"孤云独去闲"。 */
    title: string;
    /** 新英雄标记;非 0 表示近期上线的新英雄。 */
    new_type: number;
    /** 职业类型,取值对应 `heroTypes` 的 key(1 战士…6 辅助),用于按职业筛选。 */
    hero_type: number;
    /** 获取方式;代码中约定 10=周免英雄、11=新手推荐英雄。 */
    pay_type: number;
    /** 皮肤名列表,多个皮肤名以竖线 `|` 拼接,详情页按 `|` 拆分逐个展示。 */
    skin_name: string;
  }
  /** 一件装备的信息,用于装备列表与悬浮详情。 */
  interface Item {
    /** 装备编号,用于拼官方 CDN 图片地址 `itemimgo/{item_id}.png`。 */
    item_id: number;
    /** 装备名称。 */
    item_name: string;
    /** 装备类型,取值对应 `itemTypes` 的 key(1 攻击…7 辅助),用于按类型筛选。 */
    item_type: number;
    /** 售价(单件购买价),单位为游戏金币。 */
    price: number;
    /** 合成总价(含所有前置装备),单位为游戏金币。 */
    total_price: number;
    /** 装备描述,内容为 HTML 片段,展示时经 `dangerouslySetInnerHTML` 直接渲染。 */
    des1: string;
    /** 装备被动或主动效果描述,内容为 HTML 片段,可选。 */
    des2?: string;
  }
  /** 一件边境突围模式道具的信息(保留官方 JSON 原始字段名),用于边境突围模式道具列表与悬浮详情。 */
  interface BjtwItem {
    /** 道具编号(字符串形式),用于拼官方 CDN 图片地址 `itemimgo/{itemidzbid_4a}.png`。 */
    itemidzbid_4a: string;
    /** 道具名称。 */
    itemnamezwm_cd: string;
    /** 道具类型(字符串形式),取值对应 `bjtwItemTypes` 的 key(1 装备、2 道具、3 额外技能),用于按类型筛选。 */
    itemtypezbfl_30: string;
    /** 道具等级(如"4级"、"2级"),对应官网悬浮详情里的"等级"字段。 */
    itemlvzbdj_96: string;
    /** 道具基础属性或描述,可能含 `<br>` 等 HTML 标签,展示时经 `dangerouslySetInnerHTML` 直接渲染。 */
    des1zbsx_a6: string;
    /** 道具被动或附加效果描述,可能为空字符串。 */
    des2fszx_cc: string;
    /** 腾讯资料库冗余空字段,部分条目存在。 */
    zbid_7c?: string;
  }
  /** 一个召唤师技能的信息。 */
  interface Summoner {
    /** 召唤师技能编号,用于拼图片地址 `summonero/{summoner_id}.png`(大图为 `summoner/{summoner_id}-big.jpg`)。 */
    summoner_id: number;
    /** 技能名称。 */
    summoner_name: string;
    /** 解锁该技能所需的召唤师等级。 */
    summoner_rank: string;
    /** 技能效果描述。 */
    summoner_description: string;
  }
  /** 一项职业赛事的信息,用于英雄数据页按赛事筛选。 */
  interface League {
    /** 赛事状态标记。 */
    status: number;
    /** 赛事类型名称。 */
    league_type_name: string;
    /** 赛事编号,作为查询该赛事英雄数据(`queryHeroData`)的入参。 */
    league_id: string;
    /** 赛事开始时间。 */
    start_time: string;
    /** 赛事图标地址。 */
    league_icon: string;
    /** 是否置顶展示;非 0 表示置顶。 */
    is_top: number;
    /** 赛事结束时间。 */
    end_time: string;
    /** 赛事名称,作为筛选下拉框的选项文案。 */
    league_name: string;
    /** 赛季序号。 */
    season: number;
    /** 举办年份。 */
    year: number;
    /** 关联的 CC 直播赛事编号。 */
    cc_league_id: string;
    /** 直播间地址。 */
    live_room_address: string;
  }
  /** 英雄数据榜单里一名英雄的标识信息。 */
  interface HeroInfo {
    /** 英雄编号,作为数据表格的行 key。 */
    hero_id: number;
    /** 英雄名称。 */
    hero_name: string;
    /** 英雄头像地址(完整 URL,可直接用于 img src)。 */
    hero_icon: string;
  }
  /** 一名英雄在某赛事中的对局统计。 */
  interface StatisticsInfo {
    /** 出场对局数。 */
    battle_count: number;
    /** 胜利对局数。 */
    victory_battle_count: number;
    /** 失败对局数。 */
    defeated_battle_count: number;
    /** 胜率,取值为 0–1 的小数(展示时乘 100 转百分比)。 */
    win_rate: number;
    /** 场均击杀数。 */
    avg_kill_num: number;
    /** 场均助攻数。 */
    avg_assist_num: number;
    /** 场均死亡数。 */
    avg_death_num: number;
    /** 场均 KDA 值。 */
    avg_kda: number;
    /** 场均经济(金币)。 */
    avg_gold: number;
    /** 场均对局时长,单位为秒。 */
    avg_game_duration: number;
  }
  /** 一名英雄在某赛事中的 BP(Ban/Pick,禁用/选用)统计。 */
  interface BpStatisticsInfo {
    /** 被禁用次数。 */
    ban_num: number;
    /** 被禁率,取值为 0–1 的小数(展示时乘 100 转百分比)。 */
    ban_rate: number;
    /** 被选用次数。 */
    pick_num: number;
    /** 出场率(被选率),取值为 0–1 的小数(展示时乘 100 转百分比)。 */
    pick_rate: number;
  }
  /** 英雄数据榜单的一行:英雄标识 + 对局统计 + BP 统计。 */
  interface HeroData {
    /** 英雄标识信息。 */
    hero_info: HeroInfo;
    /** 对局统计。 */
    statistics_info: StatisticsInfo;
    /** BP 统计。 */
    bp_statistics_info: BpStatisticsInfo;
  }
  /** 王者营地四大区服编号:1=QQ安卓、2=QQ iOS、3=微信安卓、4=微信 iOS。 */
  type HeroPowerAreaId = '1' | '2' | '3' | '4';
  /** 国服榜单中的单名上榜玩家信息(透传王者营地 `/honor/ranklist` 原始字段)。 */
  interface HeroPowerPlayer {
    /** 榜单名次(1 表示国一)。 */
    rankNo: number | string;
    /** 玩家角色编号。 */
    roleId: string | number;
    /** 玩家游戏昵称。 */
    roleName: string;
    /** 玩家头像地址。 */
    roleIcon: string;
    /** 玩家当前段位名称,如"传奇王者"、"荣耀王者"。 */
    roleJobName: string;
    /** 荣耀战力分数。 */
    rankValue: number | string;
    /** 排名变动(正数上升、负数下降、0 不变),可选。 */
    rankChange?: number | string;
    /** 战力分变动,可选。 */
    rankValChange?: number | string;
    /** 所在区服编号,可选。 */
    serverId?: number | string;
    /** 是否隐藏资料,可选。 */
    isHide?: boolean | number;
    /** 保留 `/honor/ranklist` 返回的其他所有原始字段。 */
    [key: string]: unknown;
  }
  /** 王者营地 `/honor/ranklist` 接口返回的原始 `data` 对象。 */
  interface HeroPowerRankData {
    /** 榜单玩家列表。 */
    list: HeroPowerPlayer[];
    /** 榜单更新时间(Unix 秒级时间戳或格式化时间),可选。 */
    updateTime?: string | number;
    /** 保留 `/honor/ranklist` 接口 `data` 中的其他所有原始字段。 */
    [key: string]: unknown;
  }
  /** 单个英雄在指定大区的国服战力汇总(前 100 明细按需从 `hero-power/{area_id}/{hero_id}.json` 拉取)。 */
  interface HeroPower {
    /** 英雄编号,对应 `Hero.ename`,也用于拼官方 CDN 头像地址。 */
    hero_id: number;
    /** 英雄中文名。 */
    hero_name: string;
    /** 国一战力分(第 1 名分数)。 */
    top1_score: number;
    /** 国服最强(国十)门槛分(第 10 名分数)。 */
    top10_score: number;
    /** 国服百强门槛分(第 100 名分数)。 */
    top100_score: number;
    /** 国一玩家信息,可选。 */
    top1_player?: HeroPowerPlayer;
    /** 该英雄榜单更新时间(Unix 秒级时间戳字符串或格式化时间),可选。 */
    update_time?: string;
  }
}
