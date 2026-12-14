Dưới đây là nội dung toàn văn văn bản đặc tả bài tập, được cấu trúc theo mẫu tài liệu kỹ thuật chuẩn doanh nghiệp. Bạn chỉ cần **sao chép toàn bộ khối văn bản bên dưới và dán trực tiếp vào Google Docs hoặc Microsoft Word** (toàn bộ tiêu đề, bảng biểu, danh sách và định dạng sẽ giữ nguyên).

# **TÀI LIỆU YÊU CẦU DỰ ÁN THỰC HÀNH FRONTEND**

## **ĐỀ BÀI: XÂY DỰNG NỀN TẢNG TIN TỨC CÔNG NGHỆ & THEO DÕI THỊ TRƯỜNG "TECHPULSE"**

### **PHẦN I: GIỚI THIỆU ĐỀ TÀI VÀ MỤC TIÊU BÀI TẬP**

#### **1\. Đề bài làm về cái gì?**

Dự án yêu cầu xây dựng một ứng dụng web tổng hợp tin tức công nghệ và bảng theo dõi dữ liệu tài chính crypto theo thời gian thực có tên là **TechPulse**.

#### **2\. Mục tiêu đánh giá năng lực thực tập sinh**

* **Năng lực cốt lõi về Rendering:** Phân biệt bản chất và ứng dụng chính xác 4 cơ chế render của Next.js App Router: **SSG, ISR, SSR, và CSR** trên từng bài toán cụ thể.

* **Tư duy kiến trúc Next.js App Router:** Phân định rõ ràng ranh giới giữa Server Components và Client Components, không lạm dụng 'use client'.

* **Quản trị trạng thái (State Management):** Sử dụng React Context kết hợp LocalStorage để xử lý dữ liệu người dùng, đồng thời xử lý triệt để lỗi Hydration Mismatch.

* **Kỹ năng UI/UX với Tailwind CSS:** Dựng giao diện Responsive hoàn chỉnh (Mobile, Tablet, Desktop), xử lý mượt mà các trạng thái tải dữ liệu (Skeleton loader) và trạng thái rỗng.

* **Chất lượng mã nguồn:** Viết TypeScript chuẩn chỉnh (Strict mode, không dùng any), cấu trúc thư mục sạch và module hóa tốt.  
* 

### **PHẦN II: DANH MỤC API DỮ LIỆU ĐẦU VÀO**

*(Toàn bộ API đều mở, miễn phí và không cần đăng ký API Key)*

| STT | Endpoint | Phương thức | Mục đích sử dụng |
| :---- | :---- | :---- | :---- |
| **1** | \[https\://dummyjson.com/posts/tag-list\](https\://dummyjson.com/posts/tag-list) | GET | Lấy danh mục các chủ đề tin tức |
| **2** | \[https\://dummyjson.com/posts?limit=6\](https\://dummyjson.com/posts?limit=6) | GET | Lấy danh sách 6 bài viết nổi bật tại trang chủ |
| **3** | \[https\://dummyjson.com/posts/\](https\://dummyjson.com/posts/){id} | GET | Lấy nội dung chi tiết của một bài viết cụ thể |
| **4** | \[https\://dummyjson.com/posts/search?q=\](https\://dummyjson.com/posts/search?q=){keyword} | GET | Tìm kiếm bài viết theo từ khóa |
| **5** | \[https\://api.coincap.io/v2/assets?limit=10\](https\://api.coincap.io/v2/assets?limit=10) | GET | Lấy bảng dữ liệu Top 10 đồng Crypto mới nhất |

### **PHẦN III: CẤU TRÚC THƯ MỤC DỰ ÁN TIÊU CHUẨN**

techpulse/  
├── public/  
│   └── favicon.ico  
├── src/  
│   ├── app/  
│   │   ├── layout.tsx                \# Root layout: bọc ReadingListProvider, Navbar, Footer  
│   │   ├── page.tsx                  \# \[SSG\] Trang chủ tin tức  
│   │   ├── post/  
│   │   │   └── \[id\]/  
│   │   │       ├── page.tsx          \# \[ISR\] Chi tiết bài viết (revalidate: 30s)  
│   │   │       └── not-found.tsx     \# Giao diện lỗi 404 khi bài viết không tồn tại  
│   │   ├── market/  
│   │   │   └── page.tsx              \# \[SSR\] Bảng theo dõi giá Crypto thời gian thực  
│   │   └── search/  
│   │       └── page.tsx              \# \[CSR\] Bộ tìm kiếm bài viết tương tác cao  
│   │  
│   ├── components/  
│   │   ├── common/  
│   │   │   ├── Navbar.tsx            \# Header điều hướng chứa huy hiệu Bookmark  
│   │   │   └── Footer.tsx            \# Chân trang hệ thống  
│   │   ├── features/  
│   │   │   ├── BookmarkDrawer.tsx    \# \[Client\] Khung trượt xem nhanh bài đã lưu  
│   │   │   ├── BookmarkButton.tsx    \# \[Client\] Nút bấm lưu bài viết (Icon bookmark)  
│   │   │   ├── PostCard.tsx          \# Card hiển thị tóm tắt bài viết  
│   │   │   └── SearchInput.tsx       \# \[Client\] Ô nhập tìm kiếm tích hợp Debounce  
│   │   └── ui/  
│   │       ├── SkeletonCard.tsx      \# Khung xương chờ tải dữ liệu (animate-pulse)  
│   │       └── Badge.tsx             \# Huy hiệu nhãn danh mục bài viết  
│   │  
│   ├── context/  
│   │   └── ReadingListContext.tsx    \# Context quản lý bookmark \+ đồng bộ localStorage  
│   │  
│   ├── hooks/  
│   │   └── useDebounce.ts            \# Custom hook tối ưu tần suất gọi API tìm kiếm  
│   │  
│   ├── types/  
│   │   ├── post.ts                   \# Định nghĩa interface Post, Tag, PostsResponse  
│   │   └── crypto.ts                 \# Định nghĩa interface CryptoAsset, CryptoResponse  
│   │  
│   └── utils/  
│       └── formatters.ts             \# Hàm format số tiền USD và format giờ máy chủ  
│  
├── .env.example  
├── next.config.mjs  
├── package.json  
├── tailwind.config.ts  
└── tsconfig.json

### **PHẦN IV: ĐẶC TẢ CHI TIẾT CÁC TÍNH NĂNG VÀ CƠ CHẾ RENDER**

#### **1\. Màn hình Trang chủ (**/**) — Áp dụng SSG (Static Site Generation)**

* **Bản chất kỹ thuật:** Pre-render toàn bộ mã HTML tại thời điểm build ứng dụng. Nội dung được phân phối ngay lập tức thông qua CDN mà không phải xử lý lại trên máy chủ.  
*   
* **Yêu cầu triển khai:**  
* 

  * Khai báo trang dưới dạng Server Component (mặc định).  
  *   
  * Gọi song song 2 API: Danh sách Tag và 6 bài viết nổi bật bằng Promise.all.  
  *   
  * Cấu hình fetch mặc định hoặc { cache: 'force-cache' }.  
  *   
* **Giao diện yêu cầu:**  
* 

  * **Hero Banner:** Giới thiệu ngắn về nền tảng TechPulse.  
  *   
  * **Tag Bar:** Thanh danh mục bo tròn, cuộn ngang linh hoạt trên di động (overflow-x-auto).  
  *   
  * **Danh sách bài viết:** Bố cục dạng lưới Responsive (Mobile: 1 cột, Tablet: 2 cột, Desktop: 3 cột). Mỗi bài gồm tiêu đề, tóm tắt nội dung tối đa 2 dòng (line-clamp-2), danh mục và nút lưu bài viết.  
  *   
* **Tiêu chuẩn nghiệm thu:** Khi chạy lệnh npm run build, trang chủ bắt buộc phải mang ký hiệu tĩnh ○ (Static).  
* 

#### **2\. Màn hình Chi tiết bài viết (**/post/\[id\]**) — Áp dụng ISR (Incremental Static Regeneration)**

* **Bản chất kỹ thuật:** Tạo trước trang tĩnh tại build time cho các bài viết trọng điểm; các bài viết khác được tạo tĩnh ngầm theo nhu cầu (on-demand) và định kỳ làm mới cache nền mà không cần rebuild toàn bộ web.  
*   
* **Yêu cầu triển khai:**  
* 

  * Sử dụng hàm generateStaticParams() để build tĩnh sẵn cho 5 bài viết đầu tiên (id từ 1 đến 5).  
  *   
  * Cấu hình dynamicParams \= true để người dùng truy cập các bài viết từ id: 6 trở đi vẫn có thể render on-demand lần đầu và tự động đưa vào cache cho các lượt xem sau.  
  *   
  * Thiết lập thời gian tái tạo dữ liệu: revalidate \= 30 (30 giây) trong hàm fetch:  
  * fetch('\[https\://dummyjson.com/posts/\](https\://dummyjson.com/posts/){id}', { next: { revalidate: 30 } }).  
  *   
  * Nếu người dùng truy cập ID không hợp lệ hoặc API trả về 404, lập tức điều hướng về trang not-found.tsx thông qua hàm notFound().  
  *   
* **Giao diện yêu cầu:**  
* 

  * Nút "Quay lại Trang chủ".  
  *   
  * Tiêu đề bài viết kích thước lớn, thông tin tác giả/lượt xem, danh sách thẻ tag.  
  *   
  * Nút BookmarkButton kích thước lớn hỗ trợ lưu/hủy lưu bài viết trực tiếp.  
  *   
  * Nội dung bài viết đầy đủ được trình bày thoáng đãng, dễ đọc.  
  * 

#### **3\. Màn hình Bảng thị trường (**/market**) — Áp dụng SSR (Server-Side Rendering)**

* **Bản chất kỹ thuật:** Kết xuất giao diện trên máy chủ theo từng lượt gửi request từ trình duyệt. Dữ liệu tài chính luôn là phiên bản mới nhất tại thời điểm truy cập.  
*   
* **Yêu cầu triển khai:**  
* 

  * Khai báo Server Component kết hợp cấm lưu cache hoàn toàn:  
  * Sử dụng export const dynamic \= 'force-dynamic' hoặc cấu hình fetch('...', { cache: 'no-store' }).  
  *   
  * Lấy dữ liệu Top 10 đồng crypto từ API CoinCap.  
  *   
  * Tính toán thời gian kết xuất tại máy chủ: const serverTime \= new Date().toLocaleTimeString('vi-VN').  
  *   
* **Giao diện yêu cầu:**  
* 

  * Hộp thông báo nổi bật trên đầu trang: *"Dữ liệu được cập nhật từ máy chủ lúc: HH:mm:ss (Nhấn F5 để kiểm tra)"*.  
  *   
  * Bảng danh sách Crypto gồm các cột: Thứ hạng (\#), Tên tài sản, Ký hiệu, Giá hiện tại (USD), Thay đổi trong 24h (%).  
  *   
  * Định dạng trực quan: Biến động 24h mang giá trị dương tô màu xanh lá (text-emerald-600 bg-emerald-50), giá trị âm tô màu đỏ (text-rose-600 bg-rose-50).  
  * 

#### **4\. Màn hình Tìm kiếm (**/search**) — Áp dụng CSR (Client-Side Rendering)**

* **Bản chất kỹ thuật:** Xử lý toàn bộ logic gọi API, nạp trạng thái và kết xuất giao diện tại trình duyệt của người dùng.  
*   
* **Yêu cầu triển khai:**  
* 

  * Khai báo chỉ thị 'use client' ở đầu file component.  
  *   
  * Tạo custom hook useDebounce(value, delay) để trì hoãn việc gửi request tìm kiếm đến khi người dùng dừng nhập văn bản sau **400ms**.  
  *   
  * Gọi API tìm kiếm: \[https\://dummyjson.com/posts/search?q=\](https\://dummyjson.com/posts/search?q=){debouncedKeyword}.  
  *   
* **Giao diện & 3 trạng thái bắt buộc:**  
* 

  * **Trạng thái đang tải (Loading):** Hiển thị tối thiểu 3 thẻ bài viết dạng khung xương giả lập (\<SkeletonCard/\>) với hiệu ứng animate-pulse.  
  *   
  * **Trạng thái thành công (Success):** Hiển thị danh sách các bài viết khớp với từ khóa dưới dạng lưới.  
  *   
  * **Trạng thái rỗng (Empty):** Khi không có kết quả, hiển thị thông báo rõ ràng: *"Không tìm thấy bài viết nào phù hợp với từ khóa '{keyword}'"*.  
  * 

### **PHẦN V: QUẢN TRỊ TRẠNG THÁI TOÀN CỤC VỚI REACT CONTEXT**

Xây dựng module ReadingListContext để lưu danh sách các bài viết muốn đọc lại sau:

#### **1\. Xử lý đồng bộ LocalStorage & Khắc phục Hydration Mismatch**

* Danh sách bài viết được lưu trữ trong trình duyệt với khóa techpulse\_saved\_posts.  
*   
* **Ràng buộc quan trọng:** Next.js App Router render lần đầu trên máy chủ (nơi chưa có localStorage). Thực tập sinh phải áp dụng giải pháp đảm bảo cây DOM ban đầu khớp hoàn toàn giữa Server và Client (chỉ nạp dữ liệu LocalStorage sau khi component đã mount xong trên client). **Console trình duyệt tuyệt đối không được có thông báo lỗi đỏ "Hydration failed"**.  
* 

#### **2\. Điểm gắn kết trên giao diện**

* **Thanh điều hướng (Navbar):** Hiển thị biểu tượng Bookmark kèm số đếm số lượng bài viết đã lưu, ví dụ: \[Bookmarks (3)\].  
*   
* **Khung trượt danh sách (BookmarkDrawer):** Bấm vào icon Bookmark sẽ mở khung trượt từ cạnh phải màn hình, liệt kê các bài viết đã lưu, nút xóa từng bài và nút "Xóa tất cả".  
*   
* **Nút bấm lưu bài (BookmarkButton):** Tích hợp trên từng thẻ bài viết (Trang chủ, Trang tìm kiếm, Trang chi tiết). Đổi màu icon khi bài viết đã nằm trong danh sách.  
* 

