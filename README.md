# Claude Prep

Trang tự học tiếng Việt cho Claude Certified Associate – Foundations và Claude Certified Developer – Foundations. Mở `index.html` hoặc [học trực tuyến](https://mynameishuong.github.io/claude-foundations-vn/). Không cần cài gói hay cấp API key. Tiến độ lưu riêng trong localStorage của trình duyệt và địa chỉ trang. Xóa dữ liệu trang sẽ xóa lịch sử.

## Tài liệu đối chiếu ngày 18/12/2026

Dùng mục 4, 5, 7 và 8 của Exam Guide v1.1 có hiệu lực 07/12/2026. Nguồn gốc và thông tin đăng ký ở [CCAO-F](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf), [CCDV-F](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) và [Pearson VUE](https://www.pearsonvue.com/us/en/anthropic.html).

Mỗi bộ có 70 câu tiếng Việt tự soạn, trộn phương án và thứ tự. Bài thi thử giới hạn 120 phút. Số câu tính điểm theo thứ tự chuyên đề trong mục 5 là 9/12/9/11/9/10 cho Associate và 10/12/5/6/7/9/5/6 cho Developer. Đây là phân bổ gần đúng theo tỷ trọng. Mười câu còn lại chỉ được đánh dấu sau khi nộp.

Thang chính thức là 100–1.000 với mốc đạt 720. Hai tài liệu không công bố bảng quy đổi điểm thô. Trang dùng nội suy 100 + 900 × số đúng / 60 để minh họa. Bài luyện tính tỷ lệ đúng trên mọi câu. Câu nhiều lựa chọn cần đúng cả bộ. Mức tự ôn là quy ước nội bộ. Kết quả không thay thế kết quả thi chính thức.

## Bảo trì

- Cập nhật nguồn, bài học, tỷ lệ và số câu tính điểm trong `study.js`.
- Mỗi dòng trong `associate.js` và `developer.js` gồm câu hỏi, nhóm đáp án đúng, các phương án sai và giải thích, ngăn bằng dấu |. Dùng ^ giữa hai đáp án đúng. Giữ nguyên thứ tự câu khi đang lưu lịch sử hoặc chuyển đổi dữ liệu lưu trước khi thay đổi ID.
- Chạy `node test.cjs` để kiểm tra ngân hàng và tính điểm. GitHub Pages xuất bản nhánh main từ thư mục gốc.
