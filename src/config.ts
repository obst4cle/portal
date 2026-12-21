export interface PortalLink {
  id: 'blog' | 'github' | 'email';
  title: string;
  subtitle: string;
  note: string;
  href: string;
  external?: boolean;
  copyText?: string;
}

export const SITE_CONFIG = {
  brand: 'obst4cle',
  tagline: "These are the days we won't forget",
  description: '世界不是非黑即白，而是一道精致的灰',
  visitedKey: 'obstacle_four_seasons_visited_v1',
  links: [
    {
      id: 'blog',
      title: '个人博客',
      subtitle: 'blog.obstacle.top',
      note: '',
      href: 'https://blog.obstacle.top',
      external: true,
    },
    {
      id: 'github',
      title: 'GitHub',
      subtitle: '@obst4cle',
      note: '',
      href: 'https://github.com/obst4cle',
      external: true,
    },
    {
      id: 'email',
      title: '电子邮箱',
      subtitle: '3485793523@qq.com',
      note: '',
      href: 'mailto:3485793523@qq.com',
      external: false,
      copyText: '3485793523@qq.com',
    },
  ] satisfies PortalLink[],
};
