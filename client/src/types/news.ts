export interface News {
  id: string;
  title: string;
  description: string;
  article_url: string;
  image_url: string;
  published_utc: string;
  publisher: {
    name: string;
    homepage_url: string;
    logo_url: string;
  };
}