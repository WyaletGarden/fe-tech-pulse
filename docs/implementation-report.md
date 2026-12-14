# BÁO CÁO

**Người thực hiện: Nguyễn Đức Hùng**  
**Vị trí/Vai trò: Intern**  
**Ngày bắt đầu: 25/11/2026**  
**Ngày hoàn thành: 14/12/2026**  
**Link repository: [GitHub](https://github.com/WyaletGarden/fe-tech-pulse.git)**  

## ĐỀ BÀI: XÂY DỰNG NỀN TẢNG TIN TỨC CÔNG NGHỆ & THEO DÕI THỊ TRƯỜNG "TECHPULSE"

---

## 1. Khởi tạo dự án và cấu trúc thư mục
### Chuẩn bị môi trường, kiểm tra công cụ:
```shell
node -v
pnpm -v
git --version
```
### Môi trường dự án 
|Thành phần|Phiên bản|
|------|------|
|Node.js|26.13.1|
|pnpm|12.23.0|
|Git|2.55.0|
|Next.js|16.5.0|
|React|19.3.1|
|TypeScript|5.9.3|
|Tailwind CSS|4.3.3|

### Khởi tạo dự án:
```shell
pnpm create next-app@latest techpulse
```

### Kiểm tra cấu trúc và refactor cấu trúc dự án
- Cấu trúc khởi tạo ban đầu theo commit `4ebe848`:
```text
techpulse/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/                    # SVG assets mặc định của Create Next App
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
└── ...
```
- Commit refactor `ba21a46` chuyển App Router vào `src/app/` và tạo các thư mục `components/`, `context/`, `hooks/`, `types/`, `utils/`; các route chức năng được bổ sung trong những giai đoạn tiếp theo.
- Cấu trúc mục tiêu được đề xuất ban đầu:
```text
techpulse/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── post/
│   │   │   └── [id]/
│   │   │       ├── page.tsx
│   │   │       └── not-found.tsx
│   │   ├── market/
│   │   │   └── page.tsx
│   │   └── search/
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── features/
│   │   │   ├── BookmarkDrawer.tsx
│   │   │   ├── BookmarkButton.tsx
│   │   │   ├── PostCard.tsx
│   │   │   └── SearchInput.tsx
│   │   └── ui/
│   │       ├── SkeletonCard.tsx
│   │       └── Badge.tsx
│   │
│   ├── context/
│   │   └── ReadingListContext.tsx
│   │
│   ├── hooks/
│   │   └── useDebounce.ts
│   │
│   ├── types/
│   │   ├── post.ts
│   │   └── crypto.ts
│   │
│   └── utils/
│       └── formatters.ts
│
├── .env.example
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

- Cấu trúc hiện tại đã được mở rộng sau các giai đoạn tiếp theo:
```text
src/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── market/                 # Market page, error boundary và error state
│   ├── post/[id]/              # Post detail và not-found
│   └── search/                 # Search page
├── components/
│   ├── common/                 # Navbar, NavLinks, Footer
│   ├── features/               # Hero, tags, cards, bookmarks, search, status
│   └── ui/                     # Badge, Icon, SkeletonCard
├── context/                    # ReadingListContext
├── hooks/                      # useDebounce
├── lib/
│   ├── api/                    # Posts, validation, fetch, search, crypto
│   └── reading-list-storage.ts
├── types/                      # Post và crypto types
└── utils/                      # Formatters
```
- Cấu hình Next.js hiện nằm tại `next.config.ts`; Tailwind CSS 4 sử dụng `src/app/globals.css` để khai báo theme, không có `tailwind.config.ts`.
- File favicon hiện được đặt tại `src/app/favicon.ico` theo App Router.
### Chạy thử dự án
```shell
pnpm dev 
```
- Kiểm tra build:
```shell
pnpm build
```
---
## 2. Xây dựng data layer
### Khảo sát API:
|API|Dữ liệu khảo sát|
|------|------|
|https://dummyjson.com/posts/tag-list|Danh mục|
|https://dummyjson.com/posts?limit=6|Danh sách Post|
|https://dummyjson.com/posts/1|Một Post|
|https://dummyjson.com/posts/search?q=love|Kết quả tìm kiếm|
|https://api.coinpaprika.com/v1/tickers|Danh sách Crypto|

### Xây dựng TypeScript Types
- Định nghĩa kiểu dữ liệu bài viết, mở file src/types/post.ts và triển khai
```typescript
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
```
|Kiểu dữ liệu|Mục đích|API sử dụng|
|------|------|------|
|Tag|Đại diện cho một danh mục|API 1|
|Post|Đại diện cho một bài viết|API 2,3,4|
|PostsResponse|Đại diện cho response chứa một bài viết|API 2,4|

- Định nghĩa kiểu dữ liệu Crypto, mở file src/types/crypto.ts (Ở đây chỉ định nghĩa những thuộc tính cần thiết cho màn hình Market, không cần khai báo toàn bộ thuộc tính mà CoinPaprika trả về):
```typescript
export interface CryptoQuote {
  price: number;
  market_cap: number;
  percent_change_24h: number;
}

export interface CryptoAsset {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  quotes: {
    USD: CryptoQuote;
  };
}

export type CryptoResponse = CryptoAsset[];
```
- Cấu trúc dữ liệu
```text
CryptoResponse (Array)
  |___CryptoAsset (Object)
    id                                  string
    name                                string
    symbol                              string
    rank                                number
    quotes
     |___USD (CryptoQuote)
        price                           number
        market_cap                      number  
        percant_change_24h              number
```
- Lấy giá Bitcoin:
```typescript
asset.quotes.USD.price
```
- Lấy phần trăm biến động trong 24h:
```typescript
asset.quotes.USD.percent_change_24h
```

### Xây dựng Utility Functions
- Mở file src/utils/formatters.ts. File này có nhiệm vụ xử lý định dạng dữ liệu trước khi hiển thị lên giao diện.
- Định giá tiền USD:
```typescript
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
```
- Đây là ví dụ formatter ở giai đoạn Data Layer ban đầu. Ở giai đoạn 7, `formatCurrency()` được mở rộng để giữ độ chính xác cho giá crypto rất nhỏ; xem phần triển khai Market.
- Định dạng phần trăm biến động:
```typescript
export function formatPercentage(value: number): string {
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}
```
- Định dạng thời gian máy chủ:
```typescript
export function formatServerTime(
  date: Date = new Date()
): string {
  return date.toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}
```

### Cấu hình Environment Variables 
- Tạo file .env.example
```text
NEXT_PUBLIC_POSTS_API_URL=https://dummyjson.com
CRYPTO_API_URL=https://api.coinpaprika.com/v1
```
- Tạo file .env.local
```text
NEXT_PUBLIC_POSTS_API_URL=https://dummyjson.com
CRYPTO_API_URL=https://api.coinpaprika.com/v1
```
- Phân biệt 2 loại biến môi trường:  

|Đặc điểm|NEXT_PUBLIC_POSTS_API_URL|CRYPTO_API_URL|
|------|------|------|
|Server Component|Truy cập được|Truy cập được|
|Client Component|Truy cập được|Không được cung cấp cho client|
|Homepage|Sử dụng|Không|
|Post Detail|Sử dụng|Không|
|Search|Sử dụng|Không|
|Market|Không|Sử dụng|

### Kiểm tra 
- Sau khi hoàn thành chạy lệnh để kiểm tra:
```shell
npx tsc --noEmit
```
- Lệnh này kiểm tra lỗi TypeScript mà không tạo ra các file JavaScript. Nếu terminal không hiển thị lỗi và lệnh kết thúc thành công, bạn đã vượt qua bước kiểm tra kiểu dữ liệu.

---
## 3. Xây dựng Global State
### TechPulse có tính năng Reading List (danh sách bài viết đã lưu), cho phép người dùng:
- Lưu bài viết yêu thích
- Xóa bài viết khỏi danh sách đã lưu
- Kiểm tra một bài viết đã được lưu hay chưa
- Hiển thị số lượng bài viết đã lưu trên navbar
- Truy cập các bài viết đã lưu thông qua BookmarkDrawer
- Giữ lại bài viết sau khi tải lại trang

### Sử dụng React Context API kết hợp LocalStorage:
- Navbar, PostCard, BookmarkButton và BookmarkDrawer là những component khác nhau nhưng đều cần sử dụng chung một trạng thái.
- Ví dụ: Khi người dùng nhấn Bookmark trong PostCard, Navbar sẽ tự động cập nhật số lượng và BookmarkDrawer cũng nhận được bài viết mới mà không cần truyền props qua nhiều cấp component.

### Khởi tạo ReadingListContext:
- Xác định cấu trúc của Global State:

|Thuộc tính/Phương thức|Kiểu dữ liệu|Vai trò|
|------|------|------|
|bookmarks|Post[]|Danh sách bài viết đã lưu|
|addBookmark|Function|Thêm bài viết|
|removeBookmark|Function|Xóa bài viết theo ID|
|toggleBookmark|Function|Chuyển đổi trạng thái lưu|
|isBookmarked|Function|Kiểm tra bài viết đã lưu|
|isHydrated|boolean|Kiểm tra đã đọc LocalStorage hay chưa|

- Tạo file context: src/context/ReadingListContext.tsx
```typescript
"use client";   //Khai báo ranh giới Client Component.

import {
  createContext,    //Tạo Context để chia sẻ dữ liệu.   
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import type { Post } from "@/types/post";

interface ReadingListContextType {      //Định nghĩa những dữ liệu và phương thức Context cung cấp.
  bookmarks: Post[];
  addBookmark: (post: Post) => void;
  removeBookmark: (id: number) => void;
  toggleBookmark: (post: Post) => void;
  isBookmarked: (id: number) => boolean;
  isHydrated: boolean;
}

const ReadingListContext =
  createContext<ReadingListContextType | undefined>(
    undefined       //Giá trị mặc định khi chưa có Provider.
  );
```

- Xây dựng Provider (Viết tiếp vào file ReadingListContext.tsx):
```typescript
const STORAGE_KEY = "techpulse-reading-list";

export function ReadingListProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [bookmarks, setBookmarks] = useState<Post[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore bookmarks after hydration
          setBookmarks(parsed);
        }
      }
    } catch (error) {
      console.error("Failed to load bookmarks:", error);
    } finally {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Mark storage initialization as complete
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(bookmarks)
      );
    } catch (error) {
      console.error("Failed to save bookmarks:", error);
    }
  }, [bookmarks, isHydrated]);

  const addBookmark = (post: Post) => {
    setBookmarks((prev) => {
      if (prev.some((item) => item.id === post.id)) {
        return prev;
      }

      return [...prev, post];
    });
  };

  const removeBookmark = (id: number) => {
    setBookmarks((prev) =>
      prev.filter((post) => post.id !== id)
    );
  };

  const toggleBookmark = (post: Post) => {
    setBookmarks((prev) =>
      prev.some((item) => item.id === post.id)
        ? prev.filter((item) => item.id !== post.id)
        : [...prev, post]
    );
  };

  const isBookmarked = (id: number): boolean => {
    return bookmarks.some((post) => post.id === id);
  };

  return (
    <ReadingListContext.Provider
      value={{
        bookmarks,
        addBookmark,
        removeBookmark,
        toggleBookmark,
        isBookmarked,
        isHydrated,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}
```

- Xây dựng Custom Hook (Custom Hook giúp các component sử dụng Context đơn giản hơn):
```typescript
export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (context === undefined) {
    throw new Error(
      "useReadingList must be used within ReadingListProvider"
    );
  }

  return context;
}
```
### Xử lý Hydration Mismatch và đồng bộ LocalStorage:
- LocalStorage chỉ tồn tại trên trình duyệt, trong khi Next.js có thể thực hiện render HTML ban đầu ở phía Server.
- Khởi tạo `bookmarks = []` và `isHydrated = false` để đảm bảo dữ liệu render ban đầu giữa Server và Client giống nhau.
- Sử dụng hai `useEffect`:
  - Effect thứ nhất: Đọc dữ liệu từ LocalStorage, chuyển đổi JSON thành dữ liệu JavaScript và cập nhật vào state.
  - Effect thứ hai: Đồng bộ danh sách bài viết vào LocalStorage mỗi khi `bookmarks` thay đổi.
- Sử dụng `isHydrated` để ngăn việc ghi đè dữ liệu trong LocalStorage bằng mảng rỗng trước khi quá trình khôi phục dữ liệu hoàn tất.
- Sử dụng `try...catch` để xử lý lỗi trong quá trình đọc và ghi dữ liệu.

### Tích hợp Provider vào Root Layout:
- Import `ReadingListProvider` vào file `src/app/layout.tsx`:

```typescript
import { ReadingListProvider } from "@/context/ReadingListContext";
```

- Bọc `children` bên trong `ReadingListProvider`:

```tsx
<body
  className={`${geistSans.variable} ${geistMono.variable} antialiased`}
>
  <ReadingListProvider>
    {children}
  </ReadingListProvider>
</body>
```

- Việc đặt Provider tại Root Layout cho phép các Client Component trên toàn bộ ứng dụng truy cập chung Global State.
- Không khai báo `"use client"` trong `layout.tsx` để duy trì Root Layout dưới dạng Server Component.

### Kiểm thử Global State:
- Tạo trang kiểm thử tạm thời tại `src/app/test-context/page.tsx`.
- Khai báo một bài viết mẫu có kiểu dữ liệu `Post`.
- Sử dụng Custom Hook `useReadingList()` để truy cập các thuộc tính và phương thức của Global State.
- Chạy `npm run dev` và truy cập route `/test-context`.

Các trường hợp kiểm thử:

| Trường hợp kiểm thử | Kết quả mong đợi |
|---|---|
| Khởi tạo Global State | isHydrated = true |
| Thêm Bookmark | Số lượng bài viết tăng lên |
| Xóa Bookmark | Số lượng bài viết giảm xuống |
| Tải lại trang sau khi lưu | Bài viết vẫn tồn tại |
| Tải lại trang sau khi xóa | Bài viết không xuất hiện lại |
| Kiểm tra LocalStorage | Dữ liệu đồng nhất với state |
| Kiểm tra Console | Không có lỗi Hydration Mismatch |

- Kiểm tra dữ liệu trong Chrome DevTools → Application → Local Storage với key `techpulse-reading-list`.
- Đoạn code trên mô tả bản Reading List ban đầu, sử dụng key `techpulse-reading-list`. Sau giai đoạn 5, remediation chuyển sang key `techpulse_saved_posts`, bổ sung migration, runtime validation và deduplication; các cải tiến tiếp theo được trình bày ở mục 9.2.

### Các lỗi phát sinh trong quá trình triển khai:
- Lỗi `react-hooks/set-state-in-effect`: ESLint phát hiện việc cập nhật state trực tiếp trong `useEffect`. Xử lý bằng cách khai báo ngoại lệ ESLint tại dòng `setBookmarks(parsed)` để duy trì cơ chế khôi phục dữ liệu sau hydration.
- Lỗi `useReadingList must be used within ReadingListProvider`: Component kiểm thử không nhận được Context. Khắc phục bằng cách tích hợp Provider đúng vị trí trong Root Layout.
- Cảnh báo `Unused eslint-disable directive`: Chỉ thị bỏ qua quy tắc ESLint không được sử dụng. Xử lý bằng cách loại bỏ chỉ thị dư thừa.

### Kiểm tra chất lượng mã nguồn:
- `npx tsc --noEmit`: Không phát sinh lỗi TypeScript.
- `npx eslint src`: Không phát sinh lỗi, ghi nhận một cảnh báo ESLint liên quan đến chỉ thị dư thừa.
- `npm run dev`: Dự án hoạt động sau khi khắc phục lỗi tích hợp Provider.

### Kết quả đạt được:
- Xây dựng Global State bằng React Context API kết hợp LocalStorage.
- Triển khai đầy đủ các phương thức quản lý Reading List.
- Ngăn lưu trùng lặp bài viết.
- Xây dựng cơ chế duy trì dữ liệu sau khi tải lại trang và hạn chế Hydration Mismatch.
- Tích hợp Provider vào Root Layout, tạo nền tảng cho việc xây dựng Navbar, PostCard, BookmarkButton và BookmarkDrawer.

---
## 4. Xây dựng Layout và Components
### Xây dựng các component dùng chung:
- Chia component thành các nhóm common, features và ui theo cấu trúc dự án đã thiết kế.
- Tăng khả năng tái sử dụng component, hạn chế lặp lại mã nguồn và giúp việc bảo trì dễ dàng hơn.

|Component|Đường dẫn|Vai trò|
|------|------|------|
|Navbar|components/common/Navbar.tsx|Thanh điều hướng giữa các trang|
|Footer|components/common/Footer.tsx|Hiển thị thông tin chân trang|
|PostCard|components/features/PostCard.tsx|Hiển thị thông tin tóm tắt bài viết|
|BookmarkButton|components/features/BookmarkButton.tsx|Lưu hoặc bỏ lưu bài viết|
|BookmarkDrawer|components/features/BookmarkDrawer.tsx|Hiển thị và quản lý danh sách bài viết đã lưu|
|Badge|components/ui/Badge.tsx|Hiển thị nhãn phân loại bài viết|

### Xây dựng Root Layout:
- Cập nhật file src/app/layout.tsx để tạo bố cục chung cho toàn bộ ứng dụng.
- Sử dụng ReadingListProvider đã xây dựng ở giai đoạn 3 để cung cấp Global State cho các component.
- Navbar và Footer được sử dụng chung trên các trang mà không cần khai báo lại.

```typescript
<ReadingListProvider>
  <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
    <Navbar />

    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
      {children}
    </main>

    <Footer />
  </div>
</ReadingListProvider>
```
### Tích hợp Global State vào các component:
- BookmarkButton sử dụng Custom Hook useReadingList() để kiểm tra và thay đổi trạng thái lưu bài viết.
- BookmarkDrawer sử dụng Global State để hiển thị số lượng, danh sách và thực hiện xóa bài viết đã lưu.
- Khi Global State thay đổi, các component sử dụng Context sẽ tự động cập nhật giao diện.
- LocalStorage giúp duy trì danh sách bài viết đã lưu sau khi tải lại trang.

### Phân chia Server Component và Client Component:
|Component|Phân loại|
|------|------|
|Navbar|Server Component|
|Footer|Server Component|
|Postcard|Server Component|
|Badge|Server Component|
|BookmarkButton|Client Component|
|BookmarkDrawer|Client Component|
- Chỉ sử dụng "use client" đối với những component cần tương tác với người dùng, React Hooks hoặc Browser API.
- Sử dụng Tailwind CSS để xây dựng giao diện và hỗ trợ Responsive Design.

### Kiểm thử Layout và Shared Components:
- Tạo route kiểm thử tạm thời tại src/app/test-components/page.tsx với dữ liệu bài viết giả lập.
- Kiểm tra khả năng hiển thị của các component.
- Kiểm tra chức năng lưu, bỏ lưu và đồng bộ danh sách bài viết.
- Kiểm tra khả năng lưu trữ dữ liệu bằng LocalStorage.
- Kiểm tra Responsive Design trên Mobile, Tablet và Desktop.
- Kiểm tra TypeScript và ESLint bằng các lệnh:
```shell
npx tsc --noEmit
npx eslint src
npm run dev
```

### Kết quả:
- Xây dựng được hệ thống Layout và Shared Components có khả năng tái sử dụng.
- Tích hợp Global State vào các component phục vụ tính năng Reading List.
- Hoàn thiện nền tảng giao diện để tiếp tục xây dựng các trang chức năng của TechPulse trong những giai đoạn tiếp theo.

---
## 5. Triển khai Homepage 
### Áp dụng cơ chế SSG cho trang chủ
- Homepage được xây dựng dưới dạng Server Component.
- Dữ liệu được lấy từ API tại thời điểm build để tạo trước nội dung HTML của trang.
- Người dùng có thể truy cập nội dung đã được tạo sẵn mà không cần render lại toàn bộ trang trên máy chủ cho mỗi request.
- Các Client Component như BookmarkButton và BookmarkDrawer vẫn hỗ trợ tương tác sau quá trình Hydration.

### Cấu hình Next.js:
- Tắt Cache Components trong file next.config.ts để sử dụng các cơ chế SSG, ISR và SSR theo yêu cầu đề bài.
```typescript
const nextConfig: NextConfig = {
  cacheComponents: false,
};
```

### Xây dựng module gọi API:
- Tạo file src/lib/api/posts.ts để tách biệt logic lấy dữ liệu và logic hiển thị giao diện.
- Sử dụng Generic Type để xây dựng hàm gọi API dùng chung.
```typescript
async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: "force-cache",
  });

  if (!response.ok) {
    throw new Error(
      `Posts API request failed (${response.status} ${response.statusText}): ${url}`
    );
  }

  return response.json() as Promise<T>;
}
```
- Xây dựng hai hàm lấy dữ liệu phục vụ Homepage:

|Phương thức|Kiểu dữ liệu trả về|Vai trò|
|------|------|------|
|getTags()|Promise<string[]>|Lấy danh sách danh mục bài viết|
|getFeaturedPosts()|Promise<PostsResponse>|Lấy 6 bài viết nổi bật|

- Sử dụng cache: "force-cache" để lưu cache dữ liệu.
- Đoạn `fetchJson<T>()` ở trên phản ánh bản Data Layer triển khai tại giai đoạn 5. Sau giai đoạn 8, Data Layer được nâng cấp với shared fetch utility và runtime validation; xem mục 9.2.
- Sử dụng URLSearchParams để xây dựng các tham số truy vấn.
- Bổ sung sortBy=views và order=desc để lấy 6 bài viết có lượt xem cao nhất.

### Xây dựng Homepage Server Component:
- Cập nhật file src/app/page.tsx.
- Import các hàm từ Data Layer và tái sử dụng PostCard đã xây dựng ở giai đoạn 4.
- Sử dụng Promise.all() để gọi đồng thời hai API, giúp giảm thời gian chờ lấy dữ liệu.
```typescript
import PostCard from "@/components/features/PostCard";
import { getTags, getFeaturedPosts } from "@/lib/api/posts";

export const dynamic = "force-static";

export default async function HomePage() {
  const [tags, postsResponse] = await Promise.all([
    getTags(),
    getFeaturedPosts(),
  ]);

  const posts = postsResponse.posts;

  // Render giao diện Homepage.
}
```

### Xây dựng giao diện Homepage:
- Sử dụng Tailwind CSS để xây dựng giao diện gồm ba khu vực chính

|Khu vực|Vai trò|
|------|------|
|Hero Banner|Giới thiệu nền tảng TechPulse|
|Tag Bar|Hiển thị danh sách danh mục từ API, hỗ trợ cuộn ngang|
|Featured Posts|Hiển thị 6 bài viết nổi bật bằng PostCard|

- Sử dụng overflow-x-auto để hỗ trợ cuộn ngang Tag Bar.
- Sử dụng line-clamp-2 để giới hạn nội dung tóm tắt bài viết tối đa 2 dòng.
- Xây dựng Responsive Grid phù hợp với các kích thước màn hình:
```typescript
<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
  {posts.map((post) => (
    <PostCard key={post.id} post={post} />
  ))}
</div>
```

### Kiểm thử Homepage và xác minh SSG:
- Kiểm tra TypeScript, ESLint và production build bằng các lệnh:
```shell
pnpm.cmd exec tsc --noEmit
pnpm.cmd exec eslint src
pnpm.cmd run build
```

---
## 6. Triển khai Post Detail
### Áp dụng cơ chế ISR cho trang chi tiết bài viết:
- Xây dựng trang dưới dạng Server Component tại src/app/post/[id]/page.tsx.
- Tạo trước 5 bài viết có ID từ 1 đến 5 tại thời điểm build.
- Các bài viết hợp lệ còn lại được tạo theo nhu cầu (On-demand Static Generation) và lưu cache.
- Sau 30 giây, request tiếp theo có thể kích hoạt quá trình tái tạo nội dung nền mà không cần build lại toàn bộ ứng dụng.

### Mở rộng Data Layer:
- Cập nhật file src/lib/api/posts.ts để fetchJson<T>() nhận thêm tham số RequestInit, giữ nguyên force-cache mặc định cho Homepage.
- Xây dựng PostsApiError để phân biệt HTTP status và bổ sung hàm getPostById() lấy bài viết theo ID.
- Sử dụng next: { revalidate: 30 } để cấu hình thời gian làm mới dữ liệu.
```typescript
export async function getPostById(id: number): Promise<Post | null> {
  try {
    return await fetchJson<Post>(`${API_BASE_URL}/posts/${id}`, {
      next: { revalidate: 30 },
    });
  } catch (error) {
    if (error instanceof PostsApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}
```
- Chỉ trả về null khi API trả HTTP 404; các lỗi kết nối hoặc lỗi máy chủ được xử lý riêng.
- Ví dụ này thuộc phiên bản triển khai ban đầu của giai đoạn 6. Phase 9B thống nhất việc fetch và phân loại lỗi bằng shared fetch utility; phần cập nhật được mô tả tại mục 9.2. HTTP 404 vẫn được chuyển thành `null`; lỗi network, JSON không hợp lệ, schema không hợp lệ và HTTP error khác tiếp tục được giữ là lỗi để route xử lý riêng.

### Cấu hình Dynamic Route và ISR:
```typescript
export const dynamic = "force-static";
export const dynamicParams = true;
export const revalidate = 30;

export function generateStaticParams() {
  return [1, 2, 3, 4, 5].map((id) => ({
    id: String(id),
  }));
}
```

|Thuộc tính/Phương thức|Vai trò|
|------|------|
|dynamic|Sử dụng Static Rendering|
|dynamicParams|Cho phép tạo trang ngoài danh sách prerender theo nhu cầu|
|revalidate|Thiết lập thời gian tái xác thực cache là 30 giây|
|generateStaticParams()|Xác định 5 bài viết được tạo trước khi build|

### Xử lý ID và trạng thái Not Found:
- Sử dụng await params để lấy ID từ Dynamic Route theo cơ chế Next.js 16.
- Kiểm tra ID là số nguyên dương hợp lệ trước khi gọi API.
- Gọi notFound() khi ID không hợp lệ hoặc bài viết không tồn tại.
- Xây dựng file src/app/post/[id]/not-found.tsx để hiển thị thông báo 404 và liên kết quay về trang chủ.

### Xây dựng giao diện Post Detail:
- Sử dụng Tailwind CSS để hiển thị tiêu đề, tag, ID tác giả, lượt xem, lượt thích và toàn bộ nội dung bài viết.
- Tái sử dụng Badge, Navbar và Footer.
- Bổ sung thuộc tính size cho BookmarkButton để hỗ trợ kích thước lớn trên trang chi tiết, giữ nguyên kích thước mặc định trên PostCard.
```typescript
<BookmarkButton post={post} size="lg" />
```
- Giữ nguyên ReadingListContext để đồng bộ trạng thái lưu bài viết giữa Homepage, Post Detail và BookmarkDrawer.

### Kiểm thử và xác minh ISR:
- Kiểm tra TypeScript, ESLint và production build bằng các lệnh:
```shell
pnpm.cmd exec tsc --noEmit
pnpm.cmd exec eslint src
pnpm.cmd run build
pnpm.cmd run start
```
- Kết quả build xác nhận Homepage vẫn mang ký hiệu ○ (Static), các bài viết ID 1–5 được prerender và có initialRevalidateSeconds: 30.
- Kiểm thử /post/6 trong Production Mode, quan sát x-nextjs-cache:

|Trạng thái cache|Ý nghĩa|
|------|------|
|MISS|Tạo trang theo nhu cầu trong lần truy cập đầu tiên|
|HIT|Sử dụng nội dung đã lưu cache|
|STALE|Cache quá 30 giây, kích hoạt tái tạo nội dung nền|
|HIT|Sử dụng cache sau khi tái tạo thành công|

- Kiểm tra các ID không hợp lệ và bài viết không tồn tại đều trả HTTP 404.
- TypeScript, ESLint và production build đều thành công.
- Các kiểm thử tương tác Bookmark, LocalStorage, Responsive Design, Accessibility và Hydration trên trình duyệt chưa được xác minh.

### Kết quả:
- Hoàn thành trang chi tiết bài viết và xử lý lỗi 404.
- Xác minh thành công cơ chế ISR với 5 trang được tạo sẵn, tạo trang theo nhu cầu và revalidation 30 giây.
- Bảo toàn cơ chế SSG của Homepage và tái sử dụng các Shared Components, Global State đã xây dựng.
- Cập nhật README và chuẩn bị triển khai Market sử dụng SSR ở giai đoạn 7.

---
## 7. Triển khai Market
### Áp dụng cơ chế SSR cho trang Market:
- Xây dựng trang dưới dạng Server Component tại src/app/market/page.tsx.
- Sử dụng Server-Side Rendering (SSR) để lấy dữ liệu thị trường và tạo HTML theo từng request.
- Không lưu cache dữ liệu thị trường nhằm đảm bảo mỗi lần render trên server sử dụng dữ liệu mới được lấy từ API.
- Sử dụng CoinPaprika API để lấy thông tin thị trường tiền mã hóa.

### Xây dựng Data Layer cho Market:
- Tạo file src/lib/api/crypto.ts, sử dụng biến môi trường CRYPTO_API_URL để xác định URL của API.
- Gọi endpoint /tickers và sử dụng kiểu dữ liệu CryptoAsset đã xây dựng ở giai đoạn 2.
- Kiểm tra HTTP status, JSON response và cấu trúc dữ liệu tại runtime, đặc biệt là các trường trong quotes.USD.
- Loại bỏ tài sản có rank không hợp lệ, sắp xếp theo rank tăng dần và lấy 10 tài sản đầu tiên.
- Sử dụng cache: "no-store" khi gọi API để không tái sử dụng dữ liệu đã lưu cache.

```typescript
const response = await fetch(`${API_BASE_URL}/tickers`, {
  cache: "no-store",
});
```

- Đoạn code minh họa cấu hình fetch; API_BASE_URL đại diện cho base URL CoinPaprika đã được chuẩn hóa.

### Cấu hình SSR cho trang Market:
```typescript
export const dynamic = "force-dynamic";
```

|Cấu hình|Vai trò|
|------|------|
|dynamic = "force-dynamic"|Yêu cầu render trang trên server theo request|
|cache: "no-store"|Không lưu cache dữ liệu thị trường từ API|

- Gọi Data Layer trong async Server Component để lấy danh sách tài sản.
- Xác định thời gian render trên server sau khi lấy dữ liệu, giúp kiểm chứng việc trang được render theo từng request.

### Xây dựng giao diện Market:
- Hiển thị Top 10 tài sản tiền mã hóa theo rank bằng bảng dữ liệu.

|Thông tin|Vai trò|
|------|------|
|Rank|Thứ hạng của tài sản|
|Name|Tên tài sản|
|Symbol|Ký hiệu tài sản|
|Price (USD)|Giá hiện tại theo USD|
|24h Change|Phần trăm biến động giá trong 24 giờ|

- Cập nhật file src/utils/formatters.ts để định dạng giá USD và phần trăm biến động, đảm bảo giá có giá trị rất nhỏ không bị làm tròn thành $0.00.
- Sử dụng màu xanh cho biến động dương, màu đỏ cho biến động âm và màu trung tính cho giá trị bằng 0.
- Hiển thị thời gian render phía server và nguồn dữ liệu CoinPaprika.
- Sử dụng Tailwind CSS để hỗ trợ Responsive Design, cho phép bảng cuộn ngang trên màn hình nhỏ.

### Xử lý các trạng thái dữ liệu:
- Empty State: Hiển thị thông báo khi API trả về danh sách rỗng.
- Error State: Hiển thị thông báo khi API gặp lỗi kết nối, HTTP error hoặc trả dữ liệu không hợp lệ.
- Tạo src/app/market/MarketErrorState.tsx để hiển thị thông báo lỗi và nút Try again.
- Sử dụng router.refresh() để gửi yêu cầu render lại từ server khi người dùng nhấn Try again.
- Xây dựng src/app/market/error.tsx để xử lý các lỗi ngoài dự kiến của route Market.

### Kiểm thử và xác minh SSR:
- Kiểm tra TypeScript, ESLint và production build bằng các lệnh:
```shell
pnpm.cmd exec tsc --noEmit
pnpm.cmd exec eslint src
pnpm.cmd run build
pnpm.cmd run start
```

|Nội dung kiểm thử|Kết quả|
|------|------|
|Production build|/market mang ký hiệu ƒ (Dynamic)|
|Kiểm tra API thật|HTTP 200, hiển thị 10 tài sản theo rank 1–10|
|Gửi hai request cách nhau 7 giây|Thời gian render thay đổi, API được gọi hai lần|
|Kiểm tra cache|Cache-Control chứa no-store|
|Mock API trả []|Hiển thị Empty State|
|Mock API trả HTTP 503|Hiển thị Error State|

- TypeScript, ESLint và production build đều thành công.
- Các kiểm thử tương tác Retry, Responsive Design, Accessibility và Hydration chưa được xác minh trên trình duyệt trong lượt kiểm tra giai đoạn 7.

### Kết quả:
- Hoàn thành trang Market sử dụng cơ chế SSR và hiển thị dữ liệu thị trường từ CoinPaprika.
- Xác minh việc render theo request và lấy dữ liệu không lưu cache.
- Bảo toàn cơ chế SSG của Homepage và ISR của Post Detail.
- Cập nhật README và chuẩn bị triển khai Search sử dụng CSR ở giai đoạn 8.

---
## 8. Triển khai Search
### Áp dụng cơ chế CSR cho trang tìm kiếm:
- Xây dựng trang tại src/app/search/page.tsx dưới dạng Client Component bằng khai báo "use client".
- Sử dụng Local State để lưu từ khóa tìm kiếm và cập nhật giao diện khi người dùng nhập dữ liệu.
- Gọi API từ trình duyệt sau khi người dùng nhập từ khóa, giúp hiển thị kết quả mà không cần tải lại toàn bộ trang.
- Sử dụng Debounce 400 ms để hạn chế gửi request liên tục theo từng ký tự.

### Xây dựng Custom Hook useDebounce():
- Tạo file src/hooks/useDebounce.ts.
- Sử dụng Generic Type để Custom Hook có thể tái sử dụng với nhiều kiểu dữ liệu.
- Sử dụng useState để lưu giá trị sau debounce, useEffect kết hợp setTimeout để cập nhật giá trị sau một khoảng thời gian.
- Sử dụng clearTimeout để hủy bộ đếm thời gian cũ khi giá trị thay đổi hoặc component unmount.

```typescript
// Minh họa cơ chế hoạt động của useDebounce.
export function useDebounce<T>(value: T, delay = 400): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

### Xây dựng Data Layer cho Search:
- Tạo file src/lib/api/search.ts và xây dựng phương thức searchPosts() để gọi endpoint /posts/search?q={keyword} của DummyJSON.
- Sử dụng trim() để loại bỏ khoảng trắng dư thừa và URLSearchParams để mã hóa từ khóa.
- Không gửi request khi từ khóa rỗng hoặc chỉ chứa khoảng trắng.
- Sử dụng cache: "no-store" và AbortSignal để hỗ trợ hủy request.
- Kiểm tra HTTP status và cấu trúc dữ liệu tại runtime trước khi đưa kết quả vào state.

### Xây dựng các component phục vụ Search:

|Component|Đường dẫn|Vai trò|
|------|------|------|
|SearchInput|components/features/SearchInput.tsx|Nhập và xóa từ khóa tìm kiếm|
|SearchResults|components/features/SearchResults.tsx|Gọi API và quản lý trạng thái kết quả tìm kiếm|
|SkeletonCard|components/ui/SkeletonCard.tsx|Hiển thị giao diện tạm thời khi đang tải dữ liệu|
|PostCard|components/features/PostCard.tsx|Tái sử dụng để hiển thị bài viết trong kết quả tìm kiếm|

- Xây dựng SearchInput dưới dạng Controlled Component, bổ sung label và nút Clear Search.
- Sử dụng tối thiểu 3 SkeletonCard với hiệu ứng animate-pulse để hiển thị Loading State.
- Tái sử dụng PostCard và Responsive Grid đã xây dựng ở các giai đoạn trước.

### Quản lý trạng thái tìm kiếm:

|Trạng thái|Vai trò|
|------|------|
|Idle|Chưa nhập từ khóa hoặc đã xóa từ khóa|
|Loading|Đang chờ debounce hoặc lấy dữ liệu từ API|
|Success|Hiển thị danh sách bài viết tìm được|
|Empty|Hiển thị thông báo không tìm thấy bài viết phù hợp|
|Error|Hiển thị thông báo lỗi và nút Retry|

- Không hiển thị kết quả cũ khi người dùng đang thay đổi từ khóa.
- Sử dụng useEffect để gọi API sau khi có từ khóa đã debounce.
- Sử dụng AbortController để hủy request cũ khi từ khóa thay đổi hoặc component unmount.
- Kiểm tra signal.aborted để không cập nhật kết quả của request đã bị hủy và không hiển thị Error State khi request bị hủy.
- Nút Retry cho phép thực hiện lại request khi xảy ra lỗi API.

### Tích hợp Global State:
- Tái sử dụng PostCard và BookmarkButton để hỗ trợ lưu bài viết từ kết quả tìm kiếm.
- Sử dụng ReadingListContext hiện có để đồng bộ danh sách bài viết đã lưu giữa Search, Homepage, Post Detail, Navbar và BookmarkDrawer.
- Không tạo thêm Global State riêng cho chức năng tìm kiếm.

### Kiểm thử và xác minh CSR:
- Kiểm tra TypeScript, ESLint và production build bằng các lệnh:
```shell
pnpm.cmd exec tsc --noEmit
pnpm.cmd exec eslint src
pnpm.cmd run build
pnpm.cmd run start
```

|Nội dung kiểm thử|Kết quả|
|------|------|
|TypeScript|Không phát sinh lỗi|
|ESLint|Không phát sinh lỗi hoặc cảnh báo|
|Production build|Thành công|
|HTTP smoke test /search|HTTP 200, hiển thị Idle State|
|Kiểm tra SSR, ISR và SSG của các trang khác|Không thay đổi Rendering Strategy|

- Production build hiển thị /search với ký hiệu ○ (Static). Đây là HTML shell ban đầu được tạo sẵn, còn dữ liệu tìm kiếm được lấy và cập nhật phía client sau khi người dùng nhập từ khóa.
- Các kiểm thử thực tế về debounce 400 ms, request cancellation, race condition, Loading State, Retry, Bookmark, Responsive Design và Hydration chưa được xác minh trên trình duyệt trong lượt kiểm tra giai đoạn 8.

### Kết quả:
- Hoàn thành trang Search sử dụng CSR kết hợp Custom Hook useDebounce().
- Xây dựng các trạng thái hiển thị dữ liệu tìm kiếm và cơ chế hủy request cũ.
- Tái sử dụng PostCard và Global State, không phát sinh thêm dependency.
- Hoàn thành triển khai các trang chức năng chính của TechPulse, chuẩn bị chuyển sang giai đoạn kiểm thử và nghiệm thu.

---
## 9. Kiểm thử và nghiệm thu

### 9.1. Đánh giá tổng thể dự án — Phase 9A Final Audit
- Theo báo cáo Final Audit, dự án đạt Quality Score 75/100, có 6 findings từ FA-01 đến FA-06, không có finding mức Critical hoặc High.
- Kết luận được ghi nhận tại thời điểm audit: NEEDS REMEDIATION.
- Các vấn đề dưới đây được tóm lược theo phạm vi remediation Phase 9B; tên finding được diễn giải ngắn gọn, không thay thế nội dung chi tiết của báo cáo audit gốc.

|Finding|Vấn đề|Phương án xử lý|
|------|------|------|
|FA-01|API response được tin cậy chủ yếu qua kiểu TypeScript, chưa validate đủ dữ liệu tại runtime|Bổ sung validators cho Post, PostsResponse và tags|
|FA-02|Logic fetch và ánh xạ lỗi API chưa được dùng chung giữa Posts và Search|Tạo shared fetch utility và chuẩn hóa lỗi API|
|FA-03|Reading List dùng storage key cũ, chưa có migration an toàn|Chuyển sang key hiện tại và migrate dữ liệu hợp lệ trước khi dọn key cũ|
|FA-04|Dữ liệu LocalStorage chưa được validate đầy đủ và chưa xử lý duplicate nhất quán|Validate bookmark, giữ item hợp lệ và deduplicate theo post ID|
|FA-05|Trạng thái persistence và phục hồi dữ liệu chưa được thể hiện rõ cho người dùng|Tách hydration khỏi persistence status; bổ sung memory-only warning và recovery confirmation|
|FA-06|Chưa có automated regression tests bao phủ các ranh giới API và storage|Thêm Node.js test runner cho API validation và LocalStorage behavior|

- Báo cáo này không khẳng định đã đối chiếu chính thức với Chương III vì tài liệu Chương III không có trong các tài liệu tham chiếu hiện tại.

### 9.2. Khắc phục các vấn đề và tối ưu hóa — Phase 9B
- Bổ sung runtime validation cho `Post`, `PostsResponse` và danh sách tags tại `src/lib/api/post-validation.ts`.
- Tạo `fetchValidatedJson()` tại `src/lib/api/post-fetch.ts` để dùng chung cho Posts API và Search; phân loại lỗi network, HTTP, invalid JSON và invalid response.
- Cập nhật `src/lib/api/posts.ts` và `src/lib/api/search.ts` để dùng shared fetch utility, giữ nguyên `force-cache`, ISR 30 giây và `no-store` theo từng route.
- Tách logic LocalStorage vào `src/lib/reading-list-storage.ts`.
- Dùng key hiện tại `techpulse_saved_posts`, hỗ trợ migration từ `techpulse-reading-list`, validate bookmark, bỏ duplicate theo ID và giữ dữ liệu legacy nếu migrate thất bại.
- Reading List phân biệt trạng thái `loading`, `available`, `memory-only`, `recovery-required` và `saved-with-warning`; trạng thái hydration được quản lý riêng.
- Bổ sung `clearAllBookmarks`, cảnh báo khi chỉ lưu trong bộ nhớ và xác nhận trước khi reset dữ liệu hỏng.
- Xóa năm SVG boilerplate từ Create Next App khỏi `public/`.
- Cập nhật README về Node.js, cách chạy test, rendering strategy, API và yêu cầu network trong production build.

### 9.3. Automated Regression Tests
- Sử dụng Node.js built-in test runner, không bổ sung dependency kiểm thử.

|File|Phạm vi kiểm tra|
|------|------|
|`tests/api-validation.test.mjs`|Runtime validators, fetch options, API error mapping, 404 handling, cache contract và Search request|
|`tests/reading-list-storage.test.mjs`|Parse dữ liệu, deduplication, migration, storage failures, recovery và reset behavior|

- Bộ test gồm 36 automated tests theo kết quả được ghi nhận ở Phase 9C; lệnh chạy trên Windows:
```shell
pnpm.cmd test
```
- Kết quả đã được báo cáo tại lượt Phase 9C: **36 passed, 0 failed, 0 skipped**. Đây là kết quả lịch sử được ghi nhận, không phải lần chạy mới trong quá trình biên tập báo cáo này.
- Theo báo cáo remediation Phase 9B, Quality Score sau khắc phục là 85/100. Điểm này được trích dẫn từ báo cáo Phase 9B, không phải kết quả tính lại trong tài liệu này.

### 9.4. Cập nhật giao diện bằng Google Stitch — UI Redesign
- Xây dựng design brief theo hướng Minimalist Editorial, tạo sáu HTML prototypes bằng Google Stitch và tích hợp thiết kế vào ứng dụng Next.js hiện có.
- Prototype được dùng làm tài liệu tham khảo giao diện; dữ liệu thật, Data Layer, Global State và Rendering Strategy của ứng dụng tiếp tục được sử dụng.

|Prototype|Khu vực giao diện và component liên quan|
|------|------|
|`design/stitch/01_homepage_desktop.html`|Homepage, `HeroBanner`, `TagBar`, `PostCard`|
|`design/stitch/02_post_detail_desktop.html`|Post detail, `Badge`, `BookmarkButton`|
|`design/stitch/03_cryptocurrency_market_desktop.html`|Market, bảng tài sản và `MarketErrorState`|
|`design/stitch/04_search_results_desktop.html`|Search, `SearchInput`, `SearchResults`, `SkeletonCard`|
|`design/stitch/05_reading_list_bookmarkdrawer_desktop.html`|Navbar và `BookmarkDrawer`|
|`design/stitch/06_system_states_desktop.html`|Storage warning, recovery, empty và error states|

- Tích hợp palette và design tokens trong `src/app/globals.css` bằng Tailwind CSS 4 `@theme`.
- Dùng font Inter qua `next/font/google`, SVG Icon component cục bộ tại `src/components/ui/Icon.tsx` và `NavLinks` có active route.
- `BookmarkDrawer` và hộp xác nhận recovery dùng native `<dialog>`; trạng thái persistence được hiển thị riêng với hydration status.
- Cập nhật responsive layout trên các trang, cards, navigation, search, market và Reading List.
- Việc đối chiếu source với design files xác nhận các thành phần chính đã được triển khai. Visual fidelity chưa được xác minh bằng screenshot hoặc browser review đầy đủ.

### 9.5. Kiểm thử tổng thể và Regression Testing
- Bảng dưới đây tổng hợp kết quả được ghi nhận ở các lượt kiểm thử Phase 9B, Phase 9C và UI Redesign. Không xem các kết quả lịch sử này là lần xác minh mới.

|Nội dung kiểm thử|Kết quả được ghi nhận|Ghi chú|
|------|------|------|
|Automated regression tests|36 passed, 0 failed, 0 skipped|Node.js test runner; kết quả Phase 9C|
|TypeScript|Đạt|Kết quả được báo cáo sau remediation/UI Redesign|
|ESLint|Đạt|Kết quả được báo cáo sau remediation/UI Redesign|
|Production build|Đạt|Kết quả được báo cáo sau remediation/UI Redesign|
|Dependency audit|Chưa xác minh kết quả cụ thể|Không có dependency mới được thêm trong các thay đổi được đối chiếu; không có báo cáo advisory hoặc log audit để xác nhận kết quả|
|HTTP smoke tests|Đạt cho các route đã kiểm tra|Không thay thế browser interaction testing|
|Rendering regression|Đạt theo source/build review đã báo cáo|Homepage SSG, Post Detail ISR, Market SSR và Search CSR được giữ nguyên|
|Source review và logic tests|Đã thực hiện|Không tương đương kiểm thử giao diện trong trình duyệt|
|Browser tests sau UI Redesign|Chưa xác minh đầy đủ|Cần kiểm thử lại sau thay đổi giao diện|

- Trước UI Redesign, người dùng xác nhận bốn trang chính hoạt động bình thường. Kết quả đó không được xem là xác minh giao diện sau redesign.
- Theo kết quả UI Redesign gần nhất, automated tests, TypeScript, ESLint, production build và HTTP smoke tests đều đạt; visual review và browser interaction vẫn chưa được xác minh đầy đủ.

### 9.6. Responsive, Accessibility và Performance
- Các hạng mục cần kiểm tra trên trình duyệt sau UI Redesign:
  - Responsive tại 375px, 768px và 1440px.
  - Mở/đóng BookmarkDrawer, thao tác bookmark và Clear All.
  - LocalStorage persistence, migration và recovery confirmation.
  - Search debounce, retry và request cancellation.
  - Keyboard navigation, focus management và accessibility.
  - Hydration và các trạng thái lỗi/empty trong giao diện.
  - Lighthouse và performance metrics.
- Chưa có kết quả Lighthouse hoặc số liệu performance được xác nhận trong báo cáo hiện tại.

### 9.7. Trạng thái nghiệm thu dự án
- Các chức năng chính của TechPulse đã được triển khai qua Phase 1–8.
- Phase 9A và Phase 9B đã hoàn thành theo các báo cáo tương ứng; automated regression tests đã có kết quả được ghi nhận.
- UI Redesign đã được tích hợp vào source; visual review và browser interaction sau redesign chưa hoàn tất.
- Phase 9C cần hoàn tất kiểm thử trình duyệt sau redesign. Phase 9D chưa được thực hiện.
- Dự án chưa được tuyên bố nghiệm thu toàn bộ.
