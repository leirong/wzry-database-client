declare namespace API {
  interface Hero {
    ename: number;
    cname: string;
    title: string;
    new_type: number;
    hero_type: number;
    pay_type: number;
    skin_name: string;
  }

  interface Item {
    item_id: number;
    item_name: string;
    item_type: number;
    price: number;
    total_price: number;
    des1: string;
    des2?: string;
  }

  interface BjtwItem {
    itemidzbid_4a: string;
    itemnamezwm_cd: string;
    itemtypezbfl_30: string;
    itemlvzbdj_96: string;
    des1zbsx_a6: string;
    des2fszx_cc: string;
    zbid_7c?: string;
  }

  interface Summoner {
    summoner_id: number;
    summoner_name: string;
    summoner_rank: string;
    summoner_description: string;
  }

  interface League {
    league_id: string;
    league_name: string;
  }

  interface HeroData {
    hero_info: { hero_id: number; hero_name: string; hero_icon: string };
    statistics_info: { battle_count: number; win_rate: number };
    bp_statistics_info: { ban_rate: number; pick_rate: number };
  }

  type HeroPowerAreaId = '1' | '2' | '3' | '4';

  interface HeroPowerPlayer {
    rankNo: number | string;
    roleId: string | number;
    roleName: string;
    roleIcon: string;
    roleJobName: string;
    rankValue: number | string;
    [key: string]: unknown;
  }

  interface HeroPowerRankData {
    list: HeroPowerPlayer[];
    updateTime?: string | number;
    [key: string]: unknown;
  }

  interface HeroPower {
    hero_id: number;
    hero_name: string;
    top1_score: number;
    top10_score: number;
    top100_score: number;
    top1_player?: HeroPowerPlayer;
    update_time?: string;
  }
}
