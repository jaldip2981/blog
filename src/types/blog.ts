export interface Comment {
  id: number;
  author: string;
  text: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  content: string;
  comments: Comment[];
}
