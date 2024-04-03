export interface SportList {
  sport_id: number;
  sport_name: string;
  sport_slug: string;
  img: string;
  icon: string;
  icon_class: string;
  is_new: number;
  in_play_count: number;
  total_count: number;
}

export class SportListObj implements SportList {
  sport_id: number;
  sport_name: string;
  sport_slug: string;
  img: string;
  icon: string;
  icon_class: string;
  is_new: number;
  in_play_count: number;
  total_count: number;

  constructor(item?: SportListObj) {
    this.sport_id = item?.sport_id || 0;
    this.sport_name = item?.sport_name || '';
    this.sport_slug = item?.sport_slug || '';
    this.img = item?.img || '';
    this.icon = item?.icon || '';
    this.icon_class = item?.icon_class || '';
    this.is_new = item?.is_new || 0;
    this.in_play_count= item?.in_play_count || 0;
    this.total_count= item?.total_count || 0;
  }
}

export interface EventList {
  slug: string;
  type: string;
  sportId: string;
  eventId: string;
  marketId: string;
  title: string;
  league: string;
  time: string;
  runner1: string;
  runner2: string;
  is_fancy: string;
  is_favorite: string;
  isFancy: number;
  isJackpot: number;
  isKhado: number;
  is_tv: string;
  closeTime: string;
}

