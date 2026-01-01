
import { Post } from '../types';

export const generateRssFeed = (posts: Post[]): string => {
  const baseUrl = window.location.origin;
  const lastBuildDate = new Date().toUTCString();

  const items = posts.map(post => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/#article/${post.id}</link>
      <guid isPermaLink="false">${post.id}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.excerpt}]]></description>
      <author>${post.author}</author>
      <category>${post.category}</category>
    </item>`).join('');

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>DevPulse | Tech Blog & Podcast</title>
  <link>${baseUrl}</link>
  <description>Deep dives into modern tech, AI, and distributed systems by Alex Dev.</description>
  <language>en-us</language>
  <lastBuildDate>${lastBuildDate}</lastBuildDate>
  <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
  ${items}
</channel>
</rss>`.trim();
};

export const downloadRssFeed = (posts: Post[]) => {
  const xml = generateRssFeed(posts);
  const blob = new Blob([xml], { type: 'application/rss+xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'feed.xml';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
