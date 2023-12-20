import { Pipe, PipeTransform } from '@angular/core';
import { Region } from '@generated/enums';

type SeasonInfo = {
  seasons: number[];
  primetimes: {
    primetime: number[];
    region: Region
  }[]
}

const map: SeasonInfo[] = [
  {
    seasons: [],
    primetimes: [
      {
        primetime: [0, 1, 2, 3],
        region: Region.APAC
      },
      {
        primetime: [4, 5, 6, 7],
        region: Region.EU
      },
      {
        primetime: [8, 9, 10, 11],
        region: Region.NA
      }
    ]
  },
  {
    seasons: [6, 18],
    primetimes: [
      {
        primetime: [0, 1, 2, 3],
        region: Region.APAC
      },
      {
        primetime: [4, 5, 6, 7],
        region: Region.RU
      },
      {
        primetime: [8, 9, 10, 11],
        region: Region.EU
      },
      {
        primetime: [12, 13, 14, 15],
        region: Region.NA
      }
    ]
  }
];

@Pipe({
  name: 'prime2Region'
})
export class Primetime2RegionPipe implements PipeTransform {

  private static _seasonInfo?: SeasonInfo[];
  private seasonInfo: SeasonInfo[];

  constructor() {
    if (!Primetime2RegionPipe._seasonInfo) {
      const newMap: SeasonInfo[] = [];
      for (const season of map) {
        newMap.push({
          seasons: season.seasons.length > 0 ? Array.from({ length: season.seasons[1] - season.seasons[0] + 1 }, (_, i) => i + season.seasons[0]) : [],
          primetimes: season.primetimes
        });
      }
      Primetime2RegionPipe._seasonInfo = newMap;
    }
    this.seasonInfo = Primetime2RegionPipe._seasonInfo;
  }

  transform(primetimeId: number, seasonId: number): Region | null {
    let season = this.seasonInfo.find(s => s.seasons.includes(seasonId));
    if (!season) {
      season = this.seasonInfo[0];
    }
    if (season) {
      const primetime = season.primetimes.find(p => p.primetime.includes(primetimeId));
      if (primetime) {
        return primetime.region;
      }
    }
    return null;
  }
}
