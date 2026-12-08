export type Tag = string;

export interface Post {
  id: number;
  title: string;
  body: string;
  tags: Tag[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}