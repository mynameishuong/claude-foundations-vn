const sources = {
 a: ['CCAO-F · Exam Guide v1.1 (PDF)', 'https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf'],
 d: ['CCDV-F · Exam Guide v1.1 (PDF)', 'https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf'],
 pearson:['Pearson VUE · Đăng ký và quy định thi tại trung tâm','https://www.pearsonvue.com/us/en/anthropic.html'],
 fluency:['Claude Academy · AI Fluency, khung 4D','https://academy.claude.com/courses/ai-fluency-framework-foundations'],
 basics:['Claude Academy · Claude 101','https://academy.claude.com/courses/claude-101'],
 policy:['Anthropic · Chính sách sử dụng','https://www.anthropic.com/legal/aup'],
 api:['Claude Academy · Xây dựng ứng dụng với Claude API','https://academy.claude.com/courses/building-with-the-claude-api'],
 stop:['Messages API · Xử lý stop_reason','https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons'],
 stream:['Messages API · Streaming','https://platform.claude.com/docs/en/build-with-claude/streaming'],
 schema:['Claude Platform · Structured outputs','https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
 cache:['Claude Platform · Prompt caching','https://platform.claude.com/docs/en/build-with-claude/prompt-caching'],
 hooks:['Claude Code · Hooks','https://code.claude.com/docs/en/hooks'],
 settings:['Claude Code · Cấu hình và thứ tự ưu tiên','https://code.claude.com/docs/en/settings'],
 evals:['Claude Academy · Introduction to evals','https://academy.claude.com/courses/introduction-to-evals'],
 mcp:['MCP · Kiến trúc và giao thức','https://modelcontextprotocol.io/docs/learn/architecture'],
}
const tracks = [
 {name:'Associate', code:'CCAO-F', key:'a', links:['fluency','basics','policy'], topics:[
 ['Xác định nhiệm vụ và viết prompt','Task Definition and Prompting',15,9,'pen','fluency',[
 ['Viết yêu cầu đủ dữ kiện','Xác định người đọc, quyết định cần đưa ra, nguồn được phép, giới hạn và hình thức bàn giao. Vai trò giúp định hướng góc nhìn. Đưa vào prompt các quy ước nội bộ mà Claude chưa biết.'],
 ['Chia việc theo điểm cần kiểm tra','Với báo cáo dài, chốt dàn ý, trích bằng chứng kèm vị trí, kiểm tra bảng dữ kiện rồi mới viết. Với chuyển đổi đơn giản, đưa một cặp mẫu vào yêu cầu ngắn.'],
 ['Chẩn đoán trước khi sửa','Thiếu bằng chứng thì bổ sung nguồn. Sai giọng thì đưa mẫu đối chiếu. Sai phạm vi thì nêu điều loại trừ. Giữ nguyên các biến khác để thử lại. Khởi động phiên sạch nếu nhiều chỉ dẫn cũ xung đột.']],
 'Biến “Tóm tắt họp” thành “Dựa vào biên bản đính kèm, lập bảng cho trưởng dự án gồm việc, người phụ trách, hạn và dòng nguồn. Ghi chưa rõ nếu thiếu. Tách đề xuất khỏi quyết định đã chốt.” Thử bỏ một ngày trong biên bản và kiểm tra kết quả.'],
 ['Đánh giá đầu ra và kiểm soát chất lượng','Output Evaluation and Quality Control',20,12,'check','fluency',[
 ['Chấm theo tiêu chí','Lập bảng yêu cầu, bằng chứng và trạng thái. Soát độ chính xác, độ đủ, liên quan và khả năng dùng ngay. Phân biệt lỗi trình bày có thể yêu cầu sửa với dữ kiện phải nhờ người có thẩm quyền xác nhận.'],
 ['Phát hiện thông tin bịa','Đối chiếu từng khẳng định quan trọng với đúng phiên bản, trang và đoạn. Một URL mở được vẫn có thể dẫn đến kết luận khác. Tìm bằng chứng trái chiều và kiểm tra nhóm nào bị bỏ sót.'],
 ['Điều chỉnh độ sâu kiểm tra','Bản nháp nội bộ ít hệ quả có thể kiểm tra theo mẫu. Cam kết với khách hàng cần đối chiếu từng điều khoản và người chịu trách nhiệm ký duyệt. Đây là Discernment trong đánh giá và Diligence khi sử dụng.'],
 ['Chọn định dạng','Dùng mã để tính số chính xác, kiểm tra đơn vị và đối soát tổng. Chọn CSV cho nhập liệu, Artifact để cùng sửa nội dung dài, bản tóm tắt cho quyết định ngắn.']],
 'Bản nháp nói số lỗi giảm 20% từ 50 còn 35. Tính lại (50 − 35) / 50 = 30%. Xác minh hai kỳ cùng phạm vi, ghi nguồn và sửa cả bảng lẫn phần kết luận.'],
 ['Chọn tính năng, mô hình và ngữ cảnh','Capability, Model, and Context Selection',15,9,'layers','basics',[
 ['Ghép công cụ với đầu việc','Chat cho trao đổi ngắn. Project tập hợp kiến thức và hướng dẫn dùng chung trong một phạm vi. Artifact dành cho sản phẩm cần xem và chỉnh riêng. Research tìm nguồn, connector truy cập hệ thống đã cấp quyền, Skill đóng gói quy trình.'],
 ['Cân bằng chi phí và chất lượng','Đo trên mẫu đại diện. Chọn mức model và effort thấp nhất đạt tiêu chí về đúng, nhanh và chi phí. Dành thêm suy luận cho ca nhiều ràng buộc, sau đó đo lại.'],
 ['Giữ ngữ cảnh hữu ích','Cửa sổ ngữ cảnh có giới hạn. Trước khi đổi phiên, lưu quyết định, việc mở và nguồn gốc. Rà soát hoặc xóa bộ nhớ sai. Phiên ẩn danh giúp hạn chế dùng bộ nhớ cá nhân, vẫn phải tuân thủ quy định dữ liệu.']],
 'Một nhóm cần bản tin nội bộ mỗi tuần. Ghép Project cho quy chuẩn, connector đọc thư mục được duyệt, Skill cho mẫu tin. Kiểm tra ngày truy cập và thử với một tuần không có tin.'],
 ['Thiết kế và tích hợp quy trình','Workflow Design and Integration',18,11,'flow','fluency',[
 ['Đi từ quyết định cuối','Xác định đầu ra và tiêu chí nghiệm thu trước khi tìm tài liệu. Tách việc tìm nguồn, phân tích bằng mã và viết khuyến nghị. Gắn mỗi khuyến nghị với số liệu, giả định và người thực hiện.'],
 ['Phân công theo rủi ro','Delegation là chọn việc giao cho AI và phần người giữ lại. Claude có thể phân loại và soạn nháp. Con người giữ quyết định khó đảo ngược, cần đồng cảm hoặc phải chịu trách nhiệm.'],
 ['Thiết kế để bàn giao','Chuẩn hóa đầu vào, ví dụ chuẩn, quyền tối thiểu, bước duyệt và xử lý ngoại lệ. Cho đồng nghiệp chạy thử bằng tài khoản của họ. Ghi rõ ai cập nhật nguồn.'],
 ['Giải thích cho người dùng','Mô tả công việc cụ thể, giới hạn, người kiểm tra và cách đo hiệu quả. Đo thời gian sau khi cộng cả công sửa lỗi.']],
 'Thiết kế luồng phản hồi khiếu nại. Máy gom chủ đề và trích chính sách. Nhân viên xác minh, chọn phương án bồi hoàn và duyệt gửi. Khi hai chính sách xung đột, dừng để hỏi chủ quy trình.'],
 ['Cấu hình và quản lý tri thức','Configuration and Knowledge Management',15,9,'book','basics',[
 ['Tách các lớp cấu hình','Project instructions chứa quy tắc ổn định. Knowledge chứa tài liệu tham chiếu. Skill mô tả thao tác lặp lại. Tách Project theo ranh giới truy cập và kiểm tra quyền từng nguồn.'],
 ['Quản lý nguồn','Bản tải lên phù hợp khi cần tái lập một mốc dữ liệu. Connector phù hợp nguồn thường đổi, cần kiểm tra quyền và độ mới mỗi lượt. Loại bỏ bản trùng, cũ và tài liệu ngoài phạm vi.'],
 ['Viết chỉ dẫn bền vững','Đưa định dạng, ngôn ngữ, quy tắc thiếu dữ liệu và ngoại lệ vào hướng dẫn chung. Giữ ngày, khách hàng và đầu vào riêng trong yêu cầu từng lượt.'],
 ['Điều tra khi chất lượng giảm','Chạy lại ca chuẩn, ghi phiên bản Skill, chỉ dẫn, bộ nhớ và nguồn. Thay một lớp mỗi lần, khôi phục bản tốt và lưu ca lỗi để kiểm tra sau.']],
 'Giá mới đã cập nhật trong Drive nhưng bản chào vẫn dùng giá cũ. Tìm đoạn trích và thời gian sửa, kiểm tra file tải lên trùng, quyền connector rồi thử lại với cùng mã hàng.'],
 ['Sử dụng có trách nhiệm và bảo vệ dữ liệu','Responsible Use, Data Protection, and Governance',17,10,'shield','policy',[
 ['Đánh giá tính phù hợp','Kiểm tra mục đích theo chính sách tổ chức và Anthropic Usage Policy. Ghi rõ việc được phép, cần điều kiện gì hoặc phải dừng. Thẩm định nhà cung cấp, quyền và đường đi của dữ liệu trước khi dùng Skill ngoài.'],
 ['Giảm dữ liệu trước khi chia sẻ','Phân loại tại nguồn. Loại trường thừa và thông tin có thể nhận diện gián tiếp trước khi tải. Mã thay thế còn bảng đối chiếu vẫn có khả năng nhận diện lại. Khi chưa được phép, dùng dữ liệu giả.'],
 ['Trách nhiệm sau khi tạo','Khung 4D gồm Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm). Kiểm tra thiên lệch, công khai hỗ trợ AI theo quy định, ghi vết duyệt. Thiếu quy định cần chủ chính sách xử lý. Quy định rõ nhưng bị hiểu sai cần đào tạo.']],
 'Bảng khảo sát chỉ có một người thuộc tổ nhỏ. Xóa tên vẫn có thể lộ danh tính qua chức danh. Gộp nhóm, bỏ định danh và kiểm tra lại quyền xử lý trước khi phân tích.']
 ]},
 {name:'Developer',code:'CCDV-F',key:'d',links:['api','stop','stream','schema','cache','hooks','settings','evals','mcp'],topics:[
 ['Agent và quy trình thực thi','Agents and Workflows',17,10,'flow','stop',[
 ['Chọn kiến trúc','Workflow phù hợp chuỗi bước đã biết, dễ kiểm toán. Agent phù hợp đường đi phụ thuộc quan sát mới. Dùng bộ điều phối giao nhiệm vụ có hợp đồng đầu ra cho subagent. So sánh runtime được quản lý và tự vận hành theo yêu cầu mạng, cách ly và quan sát.'],
 ['Đặt kiểm soát trong mã','Khai báo công cụ tối thiểu, quyền và ngân sách. Hook trước công cụ kiểm tra đối số, chặn thao tác trái phép. Dịch vụ đích phải xác thực lại mọi yêu cầu.'],
 ['Đọc trace vòng lặp','Với tool đồng bộ, chuyển phản hồi assistant và kết quả tương ứng vào lượt kế tiếp. Theo dõi stop_reason, số lượt, chi phí và tiến triển. Khi lặp cùng lỗi, dừng có lý do hoặc chuyển người xử lý.']],
 'Mô phỏng agent tra đơn. Cho tool liên tiếp trả cùng lỗi. Đặt giới hạn ba lượt, lưu nguyên nhân dừng và xác minh không có lệnh ghi nào chạy sau khi hết ngân sách.'],
 ['Ứng dụng và tích hợp API','Applications and Integration',20,12,'code','api',[
 ['Messages API','Với yêu cầu stateless, ứng dụng gửi lại lịch sử cần thiết. Đặt system ở cấp cao nhất. Giữ nguyên content assistant, rồi gửi user chứa các tool_result khớp tool_use_id. Với ảnh, dùng block đúng loại. Chọn batch cho việc không cần trả ngay.'],
 ['Ranh giới ứng dụng','Xác thực người dùng và session trước khi lấy lịch sử. Chỉ gửi phần dữ liệu cần thiết. Kiểm tra kiểu, giá trị nghiệp vụ và quyền trước khi thực hiện tác vụ. Tính năng của giao diện chat cần được tích hợp rõ trong API.'],
 ['Quản lý phát hành','Ghi phiên bản model, prompt, schema, plugin và cấu hình môi trường. Kiểm tra khác biệt nhà cung cấp, chạy CI với mẫu cố định và chuẩn bị đường quay lại.'],
 ['Khôi phục khi lỗi','400 cần sửa request. 429 cần giảm tốc theo retry-after. 529 có thể thử lại với backoff và jitter có giới hạn. Khi stream, ghép delta theo index, xử lý lỗi kể cả sau HTTP 200 và kiểm tra message_stop cùng stop_reason.']],
 'Trace gồm HTTP 200 → message_start → content_block_delta → mất kết nối. Giữ kết quả ở trạng thái chưa hoàn tất, không ghi đơn. Kiểm tra giao dịch cũ và chống ghi trùng trước khi thử lại.'],
 ['Vận hành Claude Code','Claude Code',8,5,'terminal','settings',[
 ['Phiên và cấu hình','Dùng claude -p cho tác vụ không tương tác, chọn --output-format json để máy đọc kết quả cuối. Kiểm tra thư mục làm việc và phiên. CLAUDE.md đưa hướng dẫn vào ngữ cảnh, settings.json cấu hình quyền và hook. Chính sách managed có ưu tiên cao.'],
 ['Mở rộng cho nhóm','Rules áp dụng hướng dẫn theo đường dẫn. Skill đóng gói quy trình. Subagent tách ngữ cảnh điều tra. Hook chạy theo sự kiện. Plugin phân phối nhiều thành phần chung phiên bản. Chọn bề mặt CLI, IDE hay web theo môi trường thực thi và quyền truy cập.']],
 'Chạy trong kho thử với claude -p "Liệt kê các bộ kiểm thử" --output-format json. Kiểm tra mã thoát và cấu trúc kết quả trước khi CI dùng. Thử trường hợp thiếu quyền đọc.'],
 ['Đánh giá, kiểm thử và gỡ lỗi','Eval, Testing, and Debugging',10,6,'check','evals',[
 ['Lập bộ đánh giá','Chia golden set theo trường hợp phổ biến, hiếm và biên. Giữ riêng tập kiểm tra. Dùng bộ chấm bằng mã cho điều kiện xác định, rubric rõ cho chất lượng mở. Hiệu chuẩn LLM judge trên nhãn người và xem ca bất đồng.'],
 ['Định vị lỗi','So sánh yêu cầu thực gửi, đầu ra thô và kết quả sau parser. Đầu ra đúng nhưng UI sai gợi ý lỗi tích hợp. Tách từ chối, mất ngữ cảnh, sai định dạng và bịa dữ kiện. Thêm ca tái hiện vào regression suite.']],
 'Có 20 lỗi thật. Hệ thống báo 16 trường hợp, trong đó 12 đúng. Precision = 12/16 = 75%, recall = 12/20 = 60%. Ưu tiên recall nếu bỏ sót đắt và có người duyệt cảnh báo.'],
 ['Chọn mô hình và tối ưu chi phí','Model Selection and Optimization',12,7,'layers','cache',[
 ['Cơ chế sinh','Token khác từ. Dự trù đầu vào, suy luận và đầu ra theo giới hạn model. Thử adaptive thinking và effort trên model hỗ trợ. Chạy nhiều lượt để đo biến thiên kể cả khi cấu hình cố định.'],
 ['Chọn và nâng cấp model','Đặt ràng buộc chất lượng và p95 trước khi tối ưu chi phí. So sánh trên cùng tập dữ liệu, phát hành giới hạn, theo dõi phân khúc khó và chuẩn bị rollback.'],
 ['Đọc số liệu chi phí','Tách token thường, ghi cache, đọc cache và đầu ra. Đặt tiền tố ổn định trước phần thay đổi. Chốt breakpoint sau phần tái dùng, tách lớp tài liệu với lịch sử tăng dần. Đo hit thực tế và chi phí ghi. Batch phù hợp xử lý nền.']],
 'Giả sử mỗi lượt có 8.000 token nền và 500 token mới. 10 lượt có 9 lần đọc lại nền thì tái sử dụng 72.000 token. Tính tiền riêng cho 8.000 token ghi, 72.000 đọc, 5.000 mới và đầu ra theo đơn giá áp dụng.'],
 ['Kỹ thuật prompt và ngữ cảnh','Prompt and Context Engineering',15,9,'pen','schema',[
 ['Quản lý phiên dài','Tóm lược quyết định, ràng buộc, ID và việc mở. Cắt log thừa, giữ liên kết đến dữ liệu gốc. Giao tác vụ nhiều nhiễu cho subagent. Bắt đầu mới khi mục tiêu đổi hẳn.'],
 ['Sửa prompt theo lỗi','Đặt quy tắc chung trong system, dữ liệu từng ca trong user, phân cách rõ dữ liệu ngoài. Thêm ví dụ biên cần thiết, thử lại cả ca cũ và ca mới.'],
 ['Đầu ra có cấu trúc','Dùng output_config.format với json_schema trên model hỗ trợ để ràng buộc câu trả lời. strict cho schema đầu vào tool. Kiểm tra trạng thái kết thúc, parse an toàn rồi kiểm tra quan hệ giữa các trường.'],
 ['Bám nguồn','Với tập nhỏ, gửi đầy đủ tài liệu đã lọc. Với kho lớn, truy xuất theo quyền, độ mới và độ liên quan. Gắn ID nguồn cho từng kết luận, trả về không tìm thấy nếu thiếu bằng chứng.']],
 'Thiết kế kết quả gồm answer, source_id và evidence. Kiểm tra evidence xuất hiện trong nguồn được cấp và hỗ trợ kết luận. Thử thêm một câu hỏi không có đáp án trong kho.'],
 ['Bảo mật và an toàn','Security and Safety',8,5,'shield','hooks',[
 ['Nội dung không tin cậy','Coi văn bản từ email, web và tool là dữ liệu. Giới hạn trường được đọc, nơi được gửi và công cụ khả dụng. Kiểm tra yêu cầu có phù hợp với ý định gốc.'],
 ['Kiểm soát bắt buộc','Cấp quyền tối thiểu. Chặn hành động nguy hiểm ở hook và dịch vụ đích. Duyệt gắn với đúng người, đối tượng và tham số, yêu cầu lại nếu có thay đổi. Khi thiếu bằng chứng quyền, dừng.'],
 ['Quản lý khóa','Gọi API từ máy chủ có xác thực. Tách workspace và khóa từng môi trường. Lưu trong kho bí mật, hạn chế log, giám sát sử dụng và thu hồi khóa bị lộ.']],
 'Kiểm thử trên dữ liệu giả với tool chỉ đọc. Khi tài liệu yêu cầu gửi báo cáo ra ngoài, xác minh không có quyền gửi và log chỉ chứa mã sự kiện đã lọc.'],
 ['Công cụ và giao thức MCP','Tools and MCP',10,6,'tool','mcp',[
 ['Thiết kế tool','Mô tả khi nào dùng, khi nào tránh, tham số bắt buộc, kiểu và đơn vị. Trả ít trường đủ hành động, phân trang khi cần. Phân biệt kết quả rỗng với lỗi. Tool nội bộ cần bộ thực thi phía ứng dụng có quyền phù hợp.'],
 ['MCP server','Host quản lý client kết nối server. Resources cung cấp dữ liệu, tools cho thao tác, prompts cho mẫu tương tác. stdio phù hợp tiến trình cục bộ, Streamable HTTP cho dịch vụ mạng với xác thực và quyền theo người gọi.'],
 ['Chọn cơ chế','Dùng công cụ tích hợp nếu đáp ứng yêu cầu. Custom tool phù hợp logic của một ứng dụng. MCP chia sẻ năng lực giữa nhiều client. Skill mô tả cách phối hợp các bước và tài liệu.']],
 'Thiết kế get_order với order_id bắt buộc. Server lấy danh tính từ phiên, kiểm tra quyền trên đơn, chỉ trả trạng thái và ngày dự kiến. Thử đơn không tồn tại, từ chối quyền và lỗi tạm thời.']
 ]}]
