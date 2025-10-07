type Post = {
 id: number;          // id
 title: string;       // タイトル
 body: string;        // 本文
 published: boolean;  // 公開済みかどうか
};

// 編集中の投稿データ
type EditPost = Partial<Post>;

// 一覧表示用の投稿データ
type SummaryPost = Pick<Post, 'id' | 'title'>;

// 公開済みの投稿データ
type PublishedPost = Readonly<Post>;

// 以下確認用
const editPost: EditPost = {
  title: '編集中投稿データ',
};

const summaryPost: SummaryPost = {
  id: 1,
  title: '投稿データ',
};

const publishedPost: PublishedPost = {
  id: 2,
  title: '投稿済み投稿データ',
  body: '本文',
  published: true,
};

console.log('---- 編集中の投稿データ ----');
console.log(editPost);
console.log('---- 一覧表示用の投稿データ ----');
console.log(summaryPost);
console.log('---- 投稿済みの投稿データ ----');
console.log(publishedPost);