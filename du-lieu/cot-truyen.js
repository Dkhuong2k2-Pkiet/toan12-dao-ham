/* cot-truyen.js — Vương Quốc Đạo Hàm: Toán 12, Chương I (Kết nối tri thức với cuộc sống).
   KHÔNG đổi thứ tự mảng DANG (dùng trong "mã kết quả"). Thêm dạng mới vào CUỐI mảng. */
window.COT_TRUYEN = {
  DANG: [
    { id: 'khai-niem',  ten: 'Khái niệm đơn điệu, cực trị, GTLN-GTNN' },
    { id: 'don-dieu',   ten: 'Tính đơn điệu của hàm số' },
    { id: 'cuc-tri',    ten: 'Cực trị của hàm số' },
    { id: 'gtln-gtnn',  ten: 'Giá trị lớn nhất, nhỏ nhất' },
    { id: 'tiem-can',   ten: 'Đường tiệm cận' },
    { id: 'khao-sat',   ten: 'Khảo sát và đồ thị hàm số' },
    { id: 'thuc-te',    ten: 'Ứng dụng đạo hàm trong thực tiễn' }
  ],
  LOAI: {
    'trac-nghiem': 'Trắc nghiệm', 'dung-sai': 'Đúng / Sai', 'dien': 'Điền đáp số', 'sap-xep': 'Sắp xếp số',
    'truc-so': 'Trục số', 'ghep': 'Ghép đôi', 'bat-loi': 'Bắt lỗi sai', 'thu-tu-buoc': 'Sắp xếp bước giải'
  },
  MUC: { 1: 'Dễ', 2: 'Thường', 3: 'Khó' },
  LOP_NHAN_VAT: {
    'chien-binh': { ten: 'Chiến binh', icon: '⚔️', tim: 7, kiNang: 'Giáp dày: có 7 tim thay vì 5.' },
    'phap-su':    { ten: 'Pháp sư',    icon: '🔮', tim: 5, kiNang: 'Thần chú: 2 lần gợi ý miễn phí mỗi thử thách.' },
    'tham-hiem':  { ten: 'Thám hiểm',  icon: '🧭', tim: 5, kiNang: 'Ống nhòm: mỗi thử thách được loại bỏ 1 đáp án sai.' },
    'tho-ren':    { ten: 'Thợ rèn',    icon: '🔨', tim: 5, kiNang: 'Khiên rèn: lần sai đầu tiên mỗi thử thách không mất tim.' }
  },
  AVATAR: ['🦊', '🐯', '🐼', '🐸', '🦁', '🐨', '🐧', '🦄', '🐲', '🐱', '🐶', '🐵'],
  CUA_HANG: [
    { id: 'goiY',    ten: 'Cuộn gợi ý', icon: '📜', gia: 15, moTa: 'Hiện bước đầu của lời giải.' },
    { id: 'nam',     ten: 'Phép 50:50', icon: '✂️', gia: 25, moTa: 'Xoá 2 phương án sai (câu trắc nghiệm 4 phương án).' },
    { id: 'boQua',   ten: 'Giày bỏ qua', icon: '👟', gia: 35, moTa: 'Bỏ qua 1 câu, không mất tim.' },
    { id: 'binhMau', ten: 'Bình máu',   icon: '🧪', gia: 20, moTa: 'Hồi 1 tim trong lúc làm thử thách.' }
  ],
  HUY_HIEU: [
    { id: 'buoc-dau',      icon: '🌱', ten: 'Bước chân đầu tiên', moTa: 'Hoàn thành thử thách đầu tiên.' },
    { id: 'combo-5',       icon: '🔥', ten: 'Combo 5',            moTa: 'Đúng 5 câu liên tiếp.' },
    { id: 'combo-10',      icon: '⚡', ten: 'Combo 10',           moTa: 'Đúng 10 câu liên tiếp.' },
    { id: 'combo-20',      icon: '🌟', ten: 'Combo 20',           moTa: 'Đúng 20 câu liên tiếp.' },
    { id: 'hoan-hao',      icon: '💎', ten: 'Hoàn hảo',           moTa: 'Qua một thử thách mức Thường hoặc Khó mà không sai câu nào.' },
    { id: 'khong-sai-dau', icon: '🎯', ten: 'Cực trị chuẩn xác',  moTa: 'Đúng 10 câu liên tiếp về cực trị, giá trị lớn nhất, nhỏ nhất.' },
    { id: 'quy-dong',      icon: '📈', ten: 'Bậc thầy đơn điệu',  moTa: 'Đúng 10 câu về tính đơn điệu của hàm số.' },
    { id: 'luy-thua',      icon: '📐', ten: 'Bậc thầy tiệm cận',  moTa: 'Đúng 15 câu về đường tiệm cận.' },
    { id: 'tho-san-loi',   icon: '🔍', ten: 'Thợ săn lỗi sai',    moTa: 'Bắt đúng 5 lỗi sai trong lời giải.' },
    { id: 'than-toc',      icon: '⏱️', ten: 'Thần tốc',           moTa: 'Đúng từ 10 câu trở lên trong một lượt Đấu trí.' },
    { id: 'diet-boss',     icon: '🗡️', ten: 'Diệt mini-boss',      moTa: 'Đánh bại mini-boss đầu tiên.' },
    { id: 'ba-sao',        icon: '⭐', ten: 'Ba sao toàn vùng',   moTa: 'Đạt 3 sao ở mọi thử thách của một vùng.' },
    { id: 'dung-cam',      icon: '🏔️', ten: 'Dũng cảm',           moTa: 'Hoàn thành 5 thử thách ở mức Khó.' },
    { id: 'khong-bo-cuoc', icon: '🔄', ten: 'Không bỏ cuộc',      moTa: 'Hồi sinh rồi vượt qua chính thử thách đó.' },
    { id: 'cham-on',       icon: '📚', ten: 'Chăm ôn tập',        moTa: 'Giải đúng 10 câu trong Hang Ôn Tập.' },
    { id: 'nha-giau',      icon: '💰', ten: 'Nhà giàu',           moTa: 'Có 300 vàng cùng lúc.' },
    { id: 'cuu-vuong-quoc',icon: '👑', ten: 'Người giải cứu',     moTa: 'Đánh bại Quỷ Nhầm Dấu, giải phóng Vương quốc Đạo Hàm.' }
  ],
  MO_DAU: [
    'Vương quốc Đạo Hàm từng yên bình, nơi mọi đồ thị uốn lượn êm ái, biết rõ chỗ nào lên, chỗ nào xuống.',
    'Một đêm, **Quỷ Nhầm Dấu** và **Phù thủy Tối Ưu Sai** kéo đến. Chúng làm đạo hàm đổi dấu lung tung, khiến mọi đồ thị rối loạn, rồi phong ấn cả năm vùng đất.',
    'Chỉ một **Hiệp sĩ Toán học** mới phá được phong ấn. Người đó chính là em!'
  ],
  VUNG: [
    { id: 1, ten: 'Làng Đơn Điệu', icon: '🏡', mau: '#58b947', bai: 'Bài 1. Tính đơn điệu và cực trị của hàm số',
      npc: { ten: 'Cụ Cú Mèo', icon: '🦉' },
      chao: 'Hú hú! Sói Đảo Dấu làm hàm số trong làng lúc lên lúc xuống không theo quy luật. Cháu giúp ta nhé!',
      thuThach: [
        { ten: 'Cổng làng', loai: 'thu-thach', soCau: 4, uuTien: ['trac-nghiem', 'dung-sai', 'dien', 'ghep'], loi: 'Đạo hàm dương thì hàm số đồng biến. Nhớ chưa?' },
        { ten: 'Đồi Cực Trị', loai: 'thu-thach', soCau: 4, uuTien: ['truc-so', 'ghep', 'bat-loi', 'dien', 'trac-nghiem'], loi: 'Cực trị nằm ở nơi đạo hàm đổi dấu. Tìm đi!' },
        { ten: 'Đấu trí ở Chợ Phiên', loai: 'dau-tri', thoiGian: 60, loi: 'Chợ sắp đóng cửa! Trả lời thật nhanh trong 60 giây.' },
        { ten: 'Cầu Đồng Biến', loai: 'thu-thach', soCau: 4, uuTien: ['sap-xep', 'trac-nghiem', 'dung-sai', 'dien', 'thu-tu-buoc'], loi: 'Mỗi tấm ván cầu là một khoảng đơn điệu. Chọn sai là rơi tõm!' },
        { ten: 'Tháp Canh Đạo Hàm', loai: 'thu-thach', soCau: 5, uuTien: ['bat-loi', 'dien', 'ghep', 'dung-sai', 'thu-tu-buoc', 'truc-so'], loi: 'Lên tháp canh, cháu sẽ thấy đỉnh cao và đáy thấp của đồ thị.' },
        { ten: 'Hang Sói', loai: 'boss',
          boss: { ten: 'Sói Đảo Dấu', icon: '🐺', mau: [4, 5, 6],
            mo: 'Gừ… Ta đã đảo dấu đạo hàm khắp làng. Ngươi không phân biệt được lên hay xuống đâu!',
            trung: ['Á! Sao ngươi biết đạo hàm đổi dấu?', 'Đau quá! Cực trị đâu phải của ta…', 'Gừ… lại đúng nữa!'],
            danh: ['Ha ha, sai rồi!', 'Đồng biến hay nghịch biến đây?', 'Ngươi nhầm dấu rồi kìa!'],
            thua: 'Ư ử… ta trả lại quy luật cho đồ thị. Nhưng Phù thủy Tối Ưu Sai sẽ không tha cho ngươi đâu!' } }
      ] },
    { id: 2, ten: 'Thành Cao Thấp', icon: '🏰', mau: '#3d8bd9', bai: 'Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số',
      npc: { ten: 'Bác Rùa Thợ Rèn', icon: '🐢' },
      chao: 'Chậm mà chắc nhé cháu! Bóng Ma Biên quên so sánh giá trị ở hai đầu mút đoạn. Sai bét!',
      thuThach: [
        { ten: 'Cổng thành', loai: 'thu-thach', soCau: 4, uuTien: ['trac-nghiem', 'dien', 'dung-sai', 'ghep'], loi: 'Tìm giá trị lớn nhất, nhỏ nhất thì nhớ xét cả đầu mút!' },
        { ten: 'Lò rèn Đoạn [a; b]', loai: 'thu-thach', soCau: 4, uuTien: ['bat-loi', 'dien', 'trac-nghiem', 'dung-sai', 'thu-tu-buoc'], loi: 'Tính đạo hàm, tìm điểm tới hạn trong đoạn, rồi so sánh giá trị.' },
        { ten: 'Đấu trí ở Quảng trường', loai: 'dau-tri', thoiGian: 60, loi: 'Cả thành đang cổ vũ! Tính nhanh nào!' },
        { ten: 'Chợ Thành', loai: 'thu-thach', soCau: 4, uuTien: ['sap-xep', 'dien', 'trac-nghiem', 'dung-sai', 'ghep'], loi: 'Người bán, người mua đều cần tìm giá trị tốt nhất. Giúp họ nhé!' },
        { ten: 'Thư viện Tối Ưu', loai: 'thu-thach', soCau: 5, uuTien: ['truc-so', 'dien', 'thu-tu-buoc', 'trac-nghiem', 'dung-sai', 'ghep'], loi: 'Sắp xếp các bước giải cho thật chặt chẽ.' },
        { ten: 'Tháp Biên', loai: 'boss',
          boss: { ten: 'Bóng Ma Biên', icon: '👻', mau: [4, 5, 6],
            mo: 'Hú hù… Giá trị lớn nhất luôn nằm ở đầu mút! Đúng không nào?',
            trung: ['Không!!! Ngươi xét cả điểm tới hạn!', 'Điểm cực trị… ta ghét cực trị!', 'Ối, so sánh đủ giá trị rồi!'],
            danh: ['Hú hù, quên đầu mút rồi!', 'Sai rồi, hí hí!', 'Quên điểm tới hạn rồi kìa!'],
            thua: 'Hú… ta tan biến đây. Nhưng Rừng Tiệm Cận đã bị phong ấn rồi!' } }
      ] },
    { id: 3, ten: 'Rừng Tiệm Cận', icon: '🌲', mau: '#2f9e77', bai: 'Bài 3. Đường tiệm cận của đồ thị hàm số',
      npc: { ten: 'Tiên Nấm', icon: '🍄' },
      chao: 'Cây trong rừng cứ vươn mãi mà không chạm tới đường tiệm cận. Nhưng Rồng Vô Cực làm cây mọc lung tung cả!',
      thuThach: [
        { ten: 'Bìa rừng', loai: 'thu-thach', soCau: 4, uuTien: ['trac-nghiem', 'dung-sai', 'dien', 'ghep'], loi: 'Tiệm cận đứng: mẫu bằng 0 mà tử khác 0. Khắc ghi nhé!' },
        { ten: 'Suối Tiệm Cận Ngang', loai: 'thu-thach', soCau: 4, uuTien: ['ghep', 'truc-so', 'trac-nghiem', 'dien', 'dung-sai'], loi: 'Cho x tiến ra vô cực, hàm số tiến về đâu?' },
        { ten: 'Đấu trí dưới Cây Cổ Thụ', loai: 'dau-tri', thoiGian: 60, loi: 'Lá rơi rồi! Tính trước khi lá chạm đất!' },
        { ten: 'Hang Tiệm Cận Xiên', loai: 'thu-thach', soCau: 4, uuTien: ['bat-loi', 'dien', 'trac-nghiem', 'dung-sai', 'ghep'], loi: 'Chia đa thức, phần nguyên chính là tiệm cận xiên.' },
        { ten: 'Đồi Đồ Thị', loai: 'thu-thach', soCau: 5, uuTien: ['sap-xep', 'truc-so', 'dien', 'trac-nghiem', 'dung-sai', 'ghep', 'thu-tu-buoc'], loi: 'Đếm đủ các đường tiệm cận, đừng bỏ sót nhé!' },
        { ten: 'Tổ Rồng', loai: 'boss',
          boss: { ten: 'Rồng Vô Cực', icon: '🐲', mau: [4, 5, 6],
            mo: 'Gào! Hàm số nào cũng có tiệm cận! Ngươi dám cãi không?',
            trung: ['Grừ! Ngươi tìm đúng giới hạn!', 'Sao ngươi biết có điểm hổng?', 'Vảy ta rụng mất rồi!'],
            danh: ['Gào! Tính lại giới hạn đi nào!', 'Thiếu một đường tiệm cận rồi, hà hà!', 'Ngươi nhầm tiệm cận rồi!'],
            thua: 'Grừ… ta chịu thua. Hãy coi chừng Núi Khảo Sát!' } }
      ] },
    { id: 4, ten: 'Núi Khảo Sát', icon: '⛰️', mau: '#c77d2e', bai: 'Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số',
      npc: { ten: 'Đại Bàng Núi', icon: '🦅' },
      chao: 'Leo núi phải đúng quy trình: tập xác định, đạo hàm, bảng biến thiên, rồi mới vẽ. Khổng Lồ Bảng Biến Thiên đang chặn đỉnh!',
      thuThach: [
        { ten: 'Chân núi', loai: 'thu-thach', soCau: 4, uuTien: ['trac-nghiem', 'thu-tu-buoc', 'dien', 'ghep'], loi: 'Bước đầu tiên luôn là tìm tập xác định.' },
        { ten: 'Dốc Hàm Bậc Ba', loai: 'thu-thach', soCau: 4, uuTien: ['truc-so', 'trac-nghiem', 'dien', 'dung-sai', 'ghep'], loi: 'Đồ thị bậc ba có tâm đối xứng là điểm uốn.' },
        { ten: 'Đấu trí trên Vách Đá', loai: 'dau-tri', thoiGian: 60, loi: 'Gió lớn quá! Giải nhanh để bám vào vách đá!' },
        { ten: 'Cầu Giao Điểm', loai: 'thu-thach', soCau: 4, uuTien: ['bat-loi', 'dien', 'trac-nghiem', 'dung-sai', 'thu-tu-buoc'], loi: 'Số nghiệm của phương trình chính là số giao điểm của đồ thị.' },
        { ten: 'Làng Trên Mây', loai: 'thu-thach', soCau: 5, uuTien: ['sap-xep', 'dien', 'trac-nghiem', 'ghep', 'dung-sai', 'thu-tu-buoc'], loi: 'Nhận dạng đồ thị qua bảng biến thiên. Giúp dân làng với!' },
        { ten: 'Đỉnh núi', loai: 'boss',
          boss: { ten: 'Khổng Lồ Bảng Biến Thiên', icon: '🗿', mau: [4, 5, 6],
            mo: 'Ta xoá sạch bảng biến thiên rồi! Ai vẽ được đồ thị mà không có nó?',
            trung: ['Ối! Ngươi lập lại bảng rồi!', 'Điểm uốn… đau quá!', 'Đồ thị chuẩn quá!'],
            danh: ['Ha! Quên tiệm cận rồi!', 'Nhầm chiều biến thiên rồi!', 'Ầm! Sai bước khảo sát rồi!'],
            thua: 'Rầm… ta sụp đổ rồi. Lâu đài cuối cùng đã hiện ra!' } }
      ] },
    { id: 5, ten: 'Lâu Đài Ứng Dụng', icon: '🏯', mau: '#8a4fd1', bai: 'Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn. Ôn tập Chương I',
      npc: { ten: 'Công chúa Đạo Hàm', icon: '👸' },
      chao: 'Hiệp sĩ ơi! Phù thủy Tối Ưu Sai và Quỷ Nhầm Dấu đang ở trong lâu đài. Cần dùng hết mọi kiến thức của chương!',
      thuThach: [
        { ten: 'Cổng lâu đài', loai: 'thu-thach', soCau: 5, uuTien: ['trac-nghiem', 'dien', 'dung-sai', 'ghep', 'thu-tu-buoc'], loi: 'Cánh cổng chỉ mở khi em trả lời đúng.' },
        { ten: 'Hành lang Gương', loai: 'thu-thach', soCau: 5, uuTien: ['bat-loi', 'truc-so', 'dien', 'trac-nghiem', 'dung-sai', 'ghep', 'thu-tu-buoc'], loi: 'Gương phản chiếu các dạng toán của cả chương.' },
        { ten: 'Đấu trí ở Đại sảnh', loai: 'dau-tri', thoiGian: 60, loi: 'Lính canh đang tới! Nhanh tay lên!' },
        { ten: 'Phòng Kho Báu', loai: 'thu-thach', soCau: 5, uuTien: ['sap-xep', 'dien', 'bat-loi', 'ghep', 'thu-tu-buoc', 'trac-nghiem'], loi: 'Kho báu chỉ dành cho người tối ưu chính xác.' },
        { ten: 'Tháp Phù thủy', loai: 'thu-thach', soCau: 5, uuTien: ['dien', 'dung-sai', 'trac-nghiem', 'ghep', 'thu-tu-buoc'], loi: 'Sắp tới phòng ngai vàng rồi. Cố lên!' },
        { ten: 'Phòng Ngai Vàng', loai: 'boss',
          boss: { ten: 'Phù thủy Tối Ưu Sai', icon: '🧙‍♀️', mau: [4, 5, 6],
            mo: 'Hô hô! Muốn lớn nhất cứ lấy đại một điểm! Phép thuật của ta không ai phá được!',
            trung: ['Không thể nào! Ngươi lập đúng hàm số!', 'Á á! Phép thuật của ta…', 'Điều kiện thực tế… lại là điều kiện!'],
            danh: ['Hô hô, sai rồi!', 'Quên điều kiện của biến rồi cưng!', 'Phép thuật của ta mạnh lắm!'],
            thua: 'Ta… ta thua rồi! Quỷ Nhầm Dấu ơi, cứu ta!' },
          boss2: { ten: 'Quỷ Nhầm Dấu', icon: '👹', mau: [4, 5, 6],
            mo: 'Ha ha ha! Đạo hàm dương là nghịch biến! Ngươi sẽ rối dấu mãi mãi!',
            trung: ['Gàooo! Ngươi xét dấu đúng!', 'Bảng biến thiên… đâu rồi?', 'Không!!! Đạo hàm dương là đồng biến!'],
            danh: ['Ha ha, sai dấu rồi!', 'Cực đại hay cực tiểu đây?', 'Rối dấu rồi nhé!'],
            thua: 'Khônggg! Phong ấn đã vỡ… Vương quốc Đạo Hàm được tự do!' } }
      ] }
  ],
  KET_THUC: [
    'Phong ấn tan biến. Đạo hàm lại đổi dấu đúng chỗ, mọi đồ thị lại uốn lượn theo bảng biến thiên.',
    'Cả vương quốc reo vang tên em: Hiệp sĩ Toán học!'
  ]
};
