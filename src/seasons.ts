export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export interface SeasonData {
  id: SeasonId;
  kanji: string;
  en: string;
  poemTitle: string;
  author: string;
  lines: string[];
  /** Optional custom artwork path under public/seasons/ (e.g. './seasons/spring.jpg') */
  artworkUrl?: string;
  palette: {
    paper: string;
    paperSoft: string;
    ink: string;
    inkMuted: string;
    accent: string;
    accentSoft: string;
    border: string;
  };
}

export const SEASONS: SeasonData[] = [
  {
    id: 'spring',
    kanji: '春',
    en: 'SPRING',
    poemTitle: '望江南·超然台作',
    author: '苏轼',
    lines: ['休对故人思故国', '且将新火试新茶', '诗酒趁年华'],
    artworkUrl: './seasons/spring.webp',
    palette: {
      paper: '#F6F8F2',
      paperSoft: '#EDF2E6',
      ink: '#1F3328',
      inkMuted: 'rgba(31, 51, 40, 0.58)',
      accent: '#4F7A5A',
      accentSoft: '#CFE0CE',
      border: 'rgba(79, 122, 90, 0.22)',
    },
  },
  {
    id: 'summer',
    kanji: '夏',
    en: 'SUMMER',
    poemTitle: '山亭夏日',
    author: '高骈',
    lines: ['水晶帘动微风起', '满架蔷薇一院香'],
    artworkUrl: './seasons/summer.webp',
    palette: {
      paper: '#FDF8F4',
      paperSoft: '#F6ECE4',
      ink: '#2E2326',
      inkMuted: 'rgba(46, 35, 38, 0.58)',
      accent: '#C65B6E',
      accentSoft: '#F2CED5',
      border: 'rgba(198, 91, 110, 0.22)',
    },
  },
  {
    id: 'autumn',
    kanji: '秋',
    en: 'AUTUMN',
    poemTitle: '山行',
    author: '杜牧',
    lines: ['停车坐爱枫林晚', '霜叶红于二月花'],
    artworkUrl: './seasons/autumn.webp',
    palette: {
      paper: '#FCF6EE',
      paperSoft: '#F5E8D8',
      ink: '#3A211A',
      inkMuted: 'rgba(58, 33, 26, 0.6)',
      accent: '#C4452B',
      accentSoft: '#F2C7B5',
      border: 'rgba(196, 69, 43, 0.24)',
    },
  },
  {
    id: 'winter',
    kanji: '冬',
    en: 'WINTER',
    poemTitle: '山园小梅·其一',
    author: '林逋',
    lines: ['疏影横斜水清浅', '暗香浮动月黄昏'],
    artworkUrl: './seasons/winter.webp',
    palette: {
      paper: '#F5F7F9',
      paperSoft: '#EAEFF4',
      ink: '#1F2C38',
      inkMuted: 'rgba(31, 44, 56, 0.56)',
      accent: '#527591',
      accentSoft: '#CEDCE8',
      border: 'rgba(82, 117, 145, 0.24)',
    },
  },
];
