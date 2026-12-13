// Dữ liệu Ôn luyện Kiểm tra I Love Korean 4: Trang 18, 24, 32, 59, 106
// Biên soạn sát nội dung sách giáo khoa I Love Korean 4 (SNU / 서울대)

window.ILK4_TEST_DATA = {
  meta: {
    title: "Ôn luyện Kiểm tra · I Love Korean 4",
    subtitle: "Tổng hợp trọng tâm & Đề luyện tập chuyên sâu Trang 18, 24, 32, 59, 106",
    pages: [18, 24, 32, 59, 106]
  },

  // 1. TÓM TẮT CHI TIẾT 5 TRANG SÁCH
  studyPages: [
    {
      page: 18,
      unit: "Đơn vị 1 · Bài 1 (정보)",
      badgeColor: "#2563eb",
      bgTint: "#eff6ff",
      borderColor: "#bfdbfe",
      titleKo: "V-고 나서",
      titleVi: "Sau khi làm V xong thì...",
      coreRule: "Biểu thị hành động ở mệnh đề trước kết thúc hoàn toàn rồi hành động/tình huống ở mệnh đề sau mới tiếp nối diễn ra.",
      conjugation: [
        { label: "Cách chia", value: "Thân Động từ (V) + -고 나서 (không phụ thuộc patchim: 먹다 → 먹고 나서, 보다 → 보고 나서, 듣다 → 듣고 나서)" },
        { label: "Lưu ý bẫy thi #1", value: "CHỈ kết hợp với Động từ (V), KHÔNG dùng với Tính từ (A) hay Danh từ (N)." },
        { label: "Lưu ý bẫy thi #2", value: "KHÔNG chia thì quá khứ (-았/었-) ở trước '-고 나서'. Ví dụ: 숙제를 했고 나서 (❌) → 숙제를 하고 나서 (✅)." },
        { label: "Lưu ý bẫy thi #3", value: "Chủ ngữ hai vế thường giống nhau (hoặc khi khác chủ ngữ thì vế sau là kết quả kéo theo sau khi vế 1 xong). Có thể rút gọn thành '-고 나면' (nếu làm xong thì) hoặc '-고 난 후에'." }
      ],
      dialogue: [
        { speaker: "A", ko: "전시회 보고 나서 같이 밥 먹을까요?", vi: "Sau khi xem triển lãm xong chúng ta cùng ăn cơm nhé?" },
        { speaker: "B", ko: "좋아요. 밥 먹고 나서 차도 한잔 마셔요.", vi: "Được đấy. Ăn cơm xong thì uống một tách trà nữa nhé." }
      ],
      bookExercises: [
        { num: "보기", prompt: "언제 운동할 거예요? (숙제하다 → 운동하다)", answer: "숙제하고 나서 운동할 거예요.", vi: "Tôi sẽ làm bài tập xong rồi tập thể dục." },
        { num: "1)", prompt: "청소하다 → 영화를 보다", answer: "청소하고 나서 영화를 볼 거예요.", vi: "Tôi sẽ dọn dẹp (hút bụi) xong rồi xem phim." },
        { num: "2)", prompt: "텔레비전을 보다 → 책을 읽다", answer: "텔레비전을 보고 나서 책을 읽을 거예요.", vi: "Tôi sẽ xem TV xong rồi đọc sách." },
        { num: "3)", prompt: "이메일을 보내다 → 요리하다", answer: "이메일을 보내고 나서 요리할 거예요.", vi: "Tôi sẽ gửi email xong rồi nấu ăn." },
        { num: "4)", prompt: "한국어 수업이 끝나다 / 한국어를 배우다 → 여행을 가다 (한국에 가다)", answer: "한국어 수업이 끝나고 나서 여행을 갈 거예요.", vi: "Sau khi kết thúc tiết học tiếng Hàn tôi sẽ đi du lịch." }
      ],
      examples: [
        { ko: "숙제를 하고 나서 게임을 할 거예요.", vi: "Làm bài tập xong tôi sẽ chơi game." },
        { ko: "친구가 이야기를 듣고 나서 화를 냈어요.", vi: "Bạn tôi sau khi nghe câu chuyện xong thì đã nổi giận." }
      ],
      newVocab: []
    },
    {
      page: 24,
      unit: "Đơn vị 1 · Bài 2 (정보)",
      badgeColor: "#059669",
      bgTint: "#ecfdf5",
      borderColor: "#a7f3d0",
      titleKo: "A/V-기 때문에",
      titleVi: "Vì / Bởi vì... (văn phong trang trọng, rõ ràng)",
      coreRule: "Chỉ nguyên nhân hoặc lý do của một sự việc, thường dùng trong lời nói trang trọng, thuyết trình hoặc văn viết.",
      conjugation: [
        { label: "Hiện tại (A/V)", value: "Thân A/V + -기 때문에 (없다 → 없기 때문에, 오래가다 → 오래가기 때문에, 가볍다 → 가볍기 때문에)" },
        { label: "Quá khứ (A/V)", value: "Thân A/V + -았기/었기 때문에 (만들다 → 만들었기 때문에, 먹다 → 먹었기 때문에)" },
        { label: "Danh từ (N)", value: "N + 때문에 (không dùng '-기'): 비 때문에, 감기 때문에. (Hoặc N이기 때문에)" },
        { label: "Lưu ý bẫy thi #1", value: "KHÔNG dùng mệnh đề sau ở dạng câu Mệnh lệnh (-(으)세요 / -(으)십시오) hoặc Rủ rê (-(으)ㅂ시다 / -(으)ㄹ까요?). Thay vào đó dùng '-아야/어야 합니다' hoặc '-(으)니까'!" },
        { label: "Lưu ý bẫy thi #2", value: "KHÔNG chia bất quy tắc ㅂ/ㄷ/ㄹ trước '-기 때문에' ở hiện tại: 가볍다 → 가볍기 때문에 (✅), 가벼우기 때문에 (❌); 만들다 → 만들기 때문에 (✅)." }
      ],
      dialogue: [
        { speaker: "A", ko: "이건 재활용이 안 되기 때문에 쓰레기봉투에 버려야 돼요.", vi: "Cái này vì không tái chế được nên phải vứt vào túi đựng rác." },
        { speaker: "B", ko: "그래요? 몰랐어요.", vi: "Vậy sao? Tôi đã không biết đấy." }
      ],
      bookExercises: [
        { num: "보기", prompt: "이 청소기의 장점은 무엇입니까? (줄이 없다 / 편하게 청소할 수 있다)", answer: "줄이 없기 때문에 편하게 청소할 수 있습니다.", vi: "Vì không có dây nên có thể dọn dẹp một cách thoải mái." },
        { num: "1)", prompt: "태블릿 PC: 펜이 있다 / 메모를 쉽게 할 수 있다", answer: "펜이 있기 때문에 메모를 쉽게 할 수 있습니다.", vi: "Vì có bút nên có thể ghi chú dễ dàng." },
        { num: "2)", prompt: "휴대폰: 배터리가 오래가다 / 자주 충전할 필요가 없다", answer: "배터리가 오래가기 때문에 자주 충전할 필요가 없습니다.", vi: "Vì pin dùng được lâu nên không cần phải sạc thường xuyên." },
        { num: "3)", prompt: "여행 가방: 가볍다 / 여행할 때 편하다", answer: "가볍기 때문에 여행할 때 편합니다.", vi: "Vì nhẹ nên rất tiện lợi khi đi du lịch." },
        { num: "4)", prompt: "야채 주스: 여러 가지 야채가 들어 있다 / 건강에 좋다", answer: "여러 가지 야채가 들어 있기 때문에 건강에 좋습니다.", vi: "Vì có chứa nhiều loại rau củ nên tốt cho sức khỏe." }
      ],
      examples: [
        { ko: "비가 오면 길이 미끄럽기 때문에 조심해야 합니다.", vi: "Nếu trời mưa thì vì đường trơn nên phải cẩn thận." },
        { ko: "이 과자는 좋은 재료로 만들었기 때문에 믿을 수 있습니다.", vi: "Loại bánh này vì được làm bằng nguyên liệu tốt nên có thể tin tưởng được." }
      ],
      newVocab: [
        { ko: "청소기", vi: "máy hút bụi", en: "vacuum cleaner" },
        { ko: "장점", vi: "ưu điểm, điểm mạnh", en: "advantage, pros" },
        { ko: "줄", vi: "dây, dây điện, hàng", en: "line, cord" },
        { ko: "오래가다", vi: "dùng được lâu, bền lâu", en: "to last long" },
        { ko: "충전하다", vi: "sạc pin, nạp tiền", en: "to charge" },
        { ko: "야채", vi: "rau củ", en: "vegetable" }
      ]
    },
    {
      page: 32,
      unit: "Đơn vị 2 · Bài 1",
      badgeColor: "#7c3aed",
      bgTint: "#f5f3ff",
      borderColor: "#ddd6fe",
      titleKo: "A-(으)냐고, V-느냐고, N(이)냐고 하다/묻다",
      titleVi: "Hỏi xem là... (Trích dẫn gián tiếp câu hỏi)",
      coreRule: "Dùng để truyền đạt lại nội dung câu hỏi của người khác (kết hợp với 하다, 묻다, 물어보다, 여쭤보다).",
      conjugation: [
        { label: "Động từ (V)", value: "V + -느냐고 하다/묻다 (가다 → 가느냐고, 되다 → 되느냐고, 먹다 → 먹느냐고). ⚡ Bẫy bất quy tắc ㄹ: bỏ ㄹ! (살다 → 사느냐고 ✅, 살느냐고 ❌; 만들다 → 만드느냐고 ✅)" },
        { label: "있다 / 없다", value: "있느냐고 / 없느냐고 (như động từ: 먹을 수 있느냐고, 효과가 있느냐고)" },
        { label: "Tính từ (A)", value: "Có patchim + -으냐고 (많다 → 많으냐고, 좋다 → 좋으냐고) | Không patchim + -냐고 (친하다 → 친하냐고, 나쁘다 → 나쁘냐고). ⚡ Bẫy: 비싸다 → 비싸냐고, 춥다 → 추우냐고 (ㅂ→우)" },
        { label: "Danh từ (N)", value: "Có patchim + -이냐고 (무엇 → 무엇이냐고, 며칠 → 며칠이냐고) | Không patchim + -냐고 (어디 → 어디냐고, 누구 → 누구냐고)" },
        { label: "Quá khứ & Tương lai", value: "Quá khứ: -았/었느냐고 (갔느냐고, 좋았느냐고) | Tương lai: -(으)ㄹ 거냐고 / -겠느냐고" }
      ],
      dialogue: [
        { speaker: "A", ko: "우리 내일 민준 씨하고 같이 점심 먹을래요?", vi: "Ngày mai chúng ta ăn trưa cùng Min-jun nhé?" },
        { speaker: "B", ko: "좋아요. 민준 씨한테 내일 같이 먹을 수 있느냐고 물어볼게요.", vi: "Được đấy. Tôi sẽ hỏi Min-jun xem ngày mai cậu ấy có thể ăn cùng không." }
      ],
      bookExercises: [
        { num: "보기", prompt: "아침을 먹어야 돼요?", answer: "시청자가 아침을 먹어야 되느냐고 물으시는데요.", vi: "Khán giả hỏi rằng có phải ăn sáng không ạ." },
        { num: "1)", prompt: "임신했을 때 커피 마셔도 되나요?", answer: "시청자가 임신했을 때 커피를 마셔도 되느냐고 물으시는데요.", vi: "Khán giả hỏi rằng khi mang thai có được uống cà phê không ạ." },
        { num: "2)", prompt: "찬물이 건강에 나빠요?", answer: "시청자가 찬물이 건강에 나쁘냐고 물으시는데요.", vi: "Khán giả hỏi rằng nước lạnh có hại cho sức khỏe không ạ." },
        { num: "3)", prompt: "노인에게 좋은 운동은 무엇인가요?", answer: "시청자가 노인에게 좋은 운동은 무엇이냐고 물으시는데요.", vi: "Khán giả hỏi rằng môn thể thao tốt cho người cao tuổi là gì ạ." },
        { num: "4)", prompt: "인삼을 먹으면 오래 살아요?", answer: "시청자가 인삼을 먹으면 오래 사느냐고 물으시는데요.", vi: "Khán giả hỏi rằng nếu ăn nhân sâm thì có sống lâu không ạ. (Chú ý: 살다 → 사느냐고!)" },
        { num: "5)", prompt: "살 빼는 약이 효과가 있어요?", answer: "시청자가 살 빼는 약이 효과가 있느냐고 물으시는데요.", vi: "Khán giả hỏi rằng thuốc giảm cân có hiệu quả không ạ." }
      ],
      examples: [
        { ko: "다쿠야 씨가 저한테 민준 씨하고 친하냐고 했어요.", vi: "Takuya đã hỏi tôi là có thân với Min-jun không." },
        { ko: "케빈 씨가 한국 친구가 많으냐고 물었어요.", vi: "Kevin đã hỏi có nhiều bạn Hàn Quốc không." },
        { ko: "지우 씨가 어디에 가느냐고 물어봤어요.", vi: "Ji-woo đã hỏi xem đi đâu." },
        { ko: "에바 씨가 오늘이 며칠이냐고 물었어요.", vi: "Eva đã hỏi hôm nay là ngày mấy." }
      ],
      newVocab: [
        { ko: "시청자", vi: "khán giả (xem TV)", en: "viewer" },
        { ko: "임신하다", vi: "mang thai, có bầu", en: "to get pregnant" },
        { ko: "찬물", vi: "nước lạnh", en: "cold water" },
        { ko: "인삼", vi: "nhân sâm", en: "ginseng" },
        { ko: "살을 빼다", vi: "giảm cân", en: "to lose weight" },
        { ko: "효과", vi: "hiệu quả, tác dụng", en: "effect" }
      ]
    },
    {
      page: 59,
      unit: "Đơn vị 4 · Bài 1 (후회)",
      badgeColor: "#db2777",
      bgTint: "#fdf2f8",
      borderColor: "#fbcfe8",
      titleKo: "V-았어야/었어야 했는데",
      titleVi: "Lẽ ra đã nên làm... / Lẽ ra không nên làm... (Hối tiếc)",
      coreRule: "Diễn tả sự hối tiếc, ân hận về một việc trong quá khứ mà lẽ ra phải làm (nhưng đã không làm) hoặc lẽ ra không nên làm (nhưng đã lỡ làm).",
      conjugation: [
        { label: "Nguyên âm ㅏ, ㅗ", value: "V + -았어야 했는데 (오다 → 왔어야 했는데, 보다 → 봤어야 했는데, 사다 → 샀어야 했는데)" },
        { label: "Nguyên âm khác", value: "V + -었어야 했는데 (입다 → 입었어야 했는데, 먹다 → 먹었어야 했는데, 듣다 → 들었어야 했는데)" },
        { label: "Động từ 하다", value: "V-하다 → -했어야 했는데 (출발하다 → 출발했어야 했는데, 준비하다 → 준비했어야 했는데)" },
        { label: "Phủ định (Lẽ ra đừng làm)", value: "V + -지 말았어야 했는데 (포기하지 말았어야 했는데, 마시지 말았어야 했는데). ⚡ Bẫy: KHÔNG dùng 안 + V hoặc -지 않았어야 했는데!" }
      ],
      dialogue: [
        { speaker: "A", ko: "늦어서 미안해. 좀 더 일찍 출발했어야 했는데…….", vi: "Xin lỗi vì đến muộn. Lẽ ra mình phải xuất phát sớm hơn một chút mới phải..." },
        { speaker: "B", ko: "괜찮아. 나도 조금 전에 왔어.", vi: "Không sao đâu. Mình cũng vừa mới đến cách đây một lát thôi." }
      ],
      bookExercises: [
        { num: "보기 1", prompt: "며칠 전에 (동생 생일 / 축하 전화 / 깜박 잊어버리다)", answer: "며칠 전이 동생 생일이었어요. 축하 전화를 했어야 했는데 깜박 잊어버렸어요.", vi: "Mấy hôm trước là sinh nhật em tôi. Lẽ ra tôi phải gọi điện chúc mừng nhưng tôi lại quên béng mất." },
        { num: "보기 2", prompt: "어렸을 때 (수영 배우는 걸 포기하다)", answer: "저는 어렸을 때 물이 무서워서 수영 배우는 걸 포기했어요. 포기하지 말았어야 했는데…….", vi: "Hồi nhỏ vì sợ nước nên tôi đã bỏ học bơi. Lẽ ra tôi không nên từ bỏ..." },
        { num: "Gợi ý 1", prompt: "고등학교 때 (열심히 공부하다)", answer: "고등학교 때 공부를 더 열심히 했어야 했는데…….", vi: "Hồi cấp 3 lẽ ra tôi phải học chăm chỉ hơn..." },
        { num: "Gợi ý 2", prompt: "한국에 오기 전에 (한국어를 미리 배우다)", answer: "한국에 오기 전에 한국어를 미리 공부했어야 했는데…….", vi: "Trước khi đến Hàn Quốc lẽ ra tôi nên học trước tiếng Hàn..." },
        { num: "Gợi ý 3", prompt: "작년에 / 지난달에 (돈을 아껴 쓰다 / 과소비하지 말다)", answer: "지난달에 돈을 너무 많이 썼어요. 과소비하지 말았어야 했는데…….", vi: "Tháng trước tôi đã tiêu quá nhiều tiền. Lẽ ra không nên tiêu xài hoang phí..." }
      ],
      examples: [
        { ko: "은행이 문을 닫았어요. 좀 더 일찍 왔어야 했는데…….", vi: "Ngân hàng đóng cửa rồi. Lẽ ra tôi phải đến sớm hơn chút nữa..." },
        { ko: "음식이 모자라요. 음식을 많이 준비했어야 했는데…….", vi: "Đồ ăn bị thiếu rồi. Lẽ ra phải chuẩn bị nhiều đồ ăn hơn..." },
        { ko: "두꺼운 코트를 입었어야 했는데 얇게 입어서 춥네요.", vi: "Lẽ ra phải mặc áo khoác dày mà lại mặc mỏng nên lạnh quá." },
        { ko: "어제 술을 많이 마시지 말았어야 했는데 너무 많이 마셨어요.", vi: "Hôm qua lẽ ra không nên uống nhiều rượu mà tôi đã uống nhiều quá." }
      ],
      newVocab: [
        { ko: "깜박", vi: "quên béng mất, chớp mắt lơ đãng (깜박 잊어버리다)", en: "slip of the mind" }
      ]
    },
    {
      page: 106,
      unit: "Đơn vị 7 · Bài 2 (문병 - Thăm người ốm)",
      badgeColor: "#ea580c",
      bgTint: "#fff7ed",
      borderColor: "#fed7aa",
      titleKo: "병원 치료 어휘 (Từ vựng Khám chữa bệnh)",
      titleVi: "5 cụm động từ y tế trọng tâm (Trang 106)",
      coreRule: "Ghi nhớ chính xác 5 cụm danh từ + động từ cố định (collocation) khi đi bệnh viện và cách chia đuôi câu (chú ý bất quy tắc '르' của 바르다!).",
      conjugation: [
        { label: "1. 약을 바르다", value: "약을 발라요 / 약을 발랐어요 — Bôi thuốc (⚡ Bẫy bất quy tắc 르: 바르다 → 발라요! Không viết 바르어요 ❌)" },
        { label: "2. 주사를 맞다", value: "주사를 맞아요 / 주사를 맞았어요 — Tiêm thuốc, chích thuốc (dùng động từ 맞다, KHÔNG dùng 받다 hay 치다 ❌)" },
        { label: "3. 파스를 붙이다", value: "파스를 붙여요 / 파스를 붙였어요 — Dán cao dán giảm đau (⚡ Bẫy chính tả: 붙이다 = dán, KHÔNG viết 부치다 = gửi đồ ❌)" },
        { label: "4. 엑스레이를 찍다", value: "엑스레이를 찍어요 / 엑스레이를 찍었어요 — Chụp X-quang (dùng động từ 찍다 giống chụp ảnh)" },
        { label: "5. 깁스를 하다", value: "깁스를 해요 / 깁스를 했어요 — Bó bột (khi bị gãy xương tay/chân)" }
      ],
      dialogue: [
        { speaker: "Bác sĩ", ko: "뼈가 부러졌는지 확인해야 하니까 먼저 엑스레이를 찍으세요.", vi: "Vì phải kiểm tra xem xương có bị gãy không nên trước hết hãy chụp X-quang nhé." },
        { speaker: "Bệnh nhân", ko: "네, 알겠습니다. 상처에는 약을 바르고 어깨에는 파스를 붙였어요.", vi: "Vâng, tôi hiểu rồi. Vết thương tôi đã bôi thuốc còn vai thì đã dán cao dán rồi ạ." }
      ],
      bookExercises: [
        { num: "Hình 1", prompt: "상처가 났을 때 (Khi bị trầy xước / vết thương)", answer: "약을 발라요 (약을 바르다)", vi: "Bôi thuốc" },
        { num: "Hình 2", prompt: "감기가 심하거나 아플 때 (Khi bị cảm nặng / đau ốm)", answer: "주사를 맞아요 (주사를 맞다)", vi: "Tiêm thuốc" },
        { num: "Hình 3", prompt: "어깨나 허리가 결리고 아플 때 (Khi đau mỏi vai, lưng, cơ)", answer: "파스를 붙였어요 (파스를 붙이다)", vi: "Đã dán cao dán" },
        { num: "Hình 4", prompt: "뼈나 몸속을 검사할 때 (Khi kiểm tra xương / bên trong cơ thể)", answer: "엑스레이를 찍어요 (엑스레이를 찍다)", vi: "Chụp X-quang" },
        { num: "Hình 5", prompt: "다리나 팔의 뼈가 부러졌을 때 (Khi bị gãy xương chân hoặc tay)", answer: "깁스를 했어요 (깁스를 하다)", vi: "Đã bó bột" }
      ],
      examples: [
        { ko: "넘어져서 무릎에 상처가 났기 때문에 약을 발랐어요.", vi: "Vì bị ngã trầy đầu gối nên tôi đã bôi thuốc." },
        { ko: "계단에서 넘어져서 다리가 부러졌어요. 그래서 병원에서 엑스레이를 찍고 깁스를 했어요.", vi: "Tôi bị ngã cầu thang nên gãy chân. Vì vậy tôi đã chụp X-quang và bó bột ở bệnh viện." },
        { ko: "감기가 너무 심해서 병원에 가서 주사를 맞았어요.", vi: "Vì cảm nặng quá nên tôi đã đến bệnh viện tiêm thuốc." },
        { ko: "어깨가 아파서 파스를 붙였어요.", vi: "Vì đau vai nên tôi đã dán cao dán." }
      ],
      newVocab: [
        { ko: "약을 바르다", vi: "bôi thuốc (약을 발라요)", en: "to apply medicine" },
        { ko: "주사를 맞다", vi: "tiêm thuốc (주사를 맞아요)", en: "to get an injection" },
        { ko: "파스를 붙이다", vi: "dán cao dán (파스를 붙였어요)", en: "to put on a medical patch" },
        { ko: "엑스레이를 찍다", vi: "chụp X-quang (엑스레이를 찍어요)", en: "to have an x-ray taken" },
        { ko: "깁스를 하다", vi: "bó bột (깁스를 했어요)", en: "to wear a cast" }
      ]
    }
  ],

  // 2. BỘ 25 CÂU TRẮC NGHIỆM CHUẨN ĐỀ THI (5 CÂU MỖI TRANG)
  mcQuestions: [
    // --- TRANG 18: V-고 나서 (5 câu) ---
    {
      id: "mc_18_1",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      question: "A: 언제 운동할 거예요?\nB: 숙제를 (          ) 운동할 거예요.",
      options: ["하고 나서", "했고 나서", "하기 때문에", "하느냐고"],
      correct: 0,
      explanation: "Dùng 'V-고 나서' để diễn tả làm xong hành động 1 (làm bài tập) rồi mới làm hành động 2 (tập thể dục). KHÔNG dùng thì quá khứ '했고 나서' trước '-고 나서'!"
    },
    {
      id: "mc_18_2",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      question: "친구가 그 이야기를 (          ) 화를 냈어요.",
      options: ["들고 나서", "듣고 나서", "들었기 때문에", "듣었어야 했는데"],
      correct: 1,
      explanation: "Câu ví dụ gốc trang 18: '친구가 이야기를 듣고 나서 화를 냈어요.' (Bạn tôi sau khi nghe câu chuyện xong thì đã nổi giận). Trước '-고' (bắt đầu bằng phụ âm ㄱ), động từ '듣다' KHÔNG đổi ㄷ thành ㄹ → giữ nguyên '듣고 나서'."
    },
    {
      id: "mc_18_3",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      question: "다음 중 '-고 나서'를 바르게 사용한 문장을 고르십시오. (Chọn câu dùng đúng '-고 나서')",
      options: [
        "어제 날씨가 춥고 나서 집에 있었어요.",
        "저녁을 먹었고 나서 산책을 했어요.",
        "이메일을 보내고 나서 요리할 거예요.",
        "가방이 가볍고 나서 여행할 때 편해요."
      ],
      correct: 2,
      explanation: "'이메일을 보내고 나서 요리할 거예요' (Gửi email xong tôi sẽ nấu ăn) đúng hoàn toàn (Tranh 3, Tr. 18). Câu 1 và 4 sai vì '춥다, 가볍다' là tính từ; câu 2 sai vì chia quá khứ '먹었고 나서'."
    },
    {
      id: "mc_18_4",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      question: "A: 전시회 (          ) 같이 밥 먹을까요?\nB: 좋아요. 밥 먹고 나서 차도 한잔 마셔요.",
      options: ["보고 나서", "보기 때문에", "봤어야 했는데", "보느냐고"],
      correct: 0,
      explanation: "Hội thoại gốc trang 18: '전시회 보고 나서 같이 밥 먹을까요?' (Sau khi xem triển lãm xong chúng ta cùng ăn cơm nhé?)."
    },
    {
      id: "mc_18_5",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      question: "청소를 (          ) 집에서 영화를 볼 거예요.",
      options: ["했기 때문에", "하고 나서", "했어야 했는데", "하냐고"],
      correct: 1,
      explanation: "Tranh 1 trang 18: Hút bụi dọn dẹp xong rồi xem phim → '청소를 하고 나서 집에서 영화를 볼 거예요.'"
    },

    // --- TRANG 24: A/V-기 때문에 (5 câu) ---
    {
      id: "mc_24_1",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      question: "이건 재활용이 안 (          ) 쓰레기봉투에 버려야 돼요.",
      options: ["되고 나서", "되기 때문에", "되었어야 했는데", "되느냐고"],
      correct: 1,
      explanation: "Hội thoại gốc trang 24: '이건 재활용이 안 되기 때문에 쓰레기봉투에 버려야 돼요.' (Vì cái này không tái chế được nên phải vứt vào túi rác)."
    },
    {
      id: "mc_24_2",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      question: "이 여행 가방은 (          ) 여행할 때 아주 편합니다.",
      options: ["가벼우기 때문에", "가볍기 때문에", "가볍고 나서", "가벼우냐고"],
      correct: 1,
      explanation: "Bẫy bất quy tắc ㅂ! Trước '-기 때문에' (bắt đầu bằng phụ âm ㄱ), gốc tính từ '가볍다' giữ nguyên ㅂ → '가볍기 때문에' (Bài tập 3, Tr. 24)."
    },
    {
      id: "mc_24_3",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      question: "이 과자는 좋은 재료로 (          ) 믿을 수 있습니다.",
      options: ["만들기 때문에", "만들었기 때문에", "만들고 나서", "만드느냐고"],
      correct: 1,
      explanation: "Ví dụ chuẩn trang 24: Hành động 'làm bánh' đã diễn ra trong quá khứ nên dùng quá khứ '-았/었기 때문에' → '만들었기 때문에' (Vì đã được làm bằng nguyên liệu tốt nên có thể tin tưởng)."
    },
    {
      id: "mc_24_4",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      question: "이 휴대폰은 배터리가 (          ) 자주 충전할 필요가 없습니다.",
      options: ["오래가기 때문에", "오래가고 나서", "오래갔어야 했는데", "오래가느냐고"],
      correct: 0,
      explanation: "Bài tập 2 trang 24: '배터리가 오래가기 때문에 자주 충전할 필요가 없습니다.' (Vì pin dùng được lâu nên không cần sạc thường xuyên). Từ mới: 오래가다 (dùng lâu), 충전하다 (sạc pin)."
    },
    {
      id: "mc_24_5",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      question: "다음 중 '-기 때문에'의 사용이 틀린 문장을 고르십시오. (Chọn câu SAI ngữ pháp)",
      options: [
        "비가 오면 길이 미끄럽기 때문에 조심해야 합니다.",
        "여러 가지 야채가 들어 있기 때문에 건강에 좋습니다.",
        "날씨가 춥기 때문에 따뜻한 옷을 입으세요.",
        "펜이 있기 때문에 메모를 쉽게 할 수 있습니다."
      ],
      correct: 2,
      explanation: "Bẫy kinh điển TOPIK & lớp học! '-기 때문에' KHÔNG được đi với câu mệnh lệnh '-(으)세요' hay rủ rê '-(으)ㅂ시다'. Câu 3 phải sửa thành '날씨가 추우니까 따뜻한 옷을 입으세요' hoặc '날씨가 춥기 때문에 따뜻한 옷을 입어야 합니다'."
    },

    // --- TRANG 32: Gián tiếp câu hỏi -(으)냐고/-느냐고/-(이)냐고 (5 câu) ---
    {
      id: "mc_32_1",
      page: 32,
      tag: "Tr. 32 · -(으)냐고/-느냐고",
      question: "직접 화법: \"인삼을 먹으면 오래 살아요?\"\n➔ 시청자가 인삼을 먹으면 오래 (          ) 물으시는데요.",
      options: ["살느냐고", "사느냐고", "살으냐고", "살이냐고"],
      correct: 1,
      explanation: "Bẫy bất quy tắc ㄹ cực kỳ hay ra thi (Câu 4, Tr. 32)! Động từ '살다' có patchim ㄹ gặp '-느냐고' (bắt đầu bằng ㄴ) thì PHẢI bỏ ㄹ → '사느냐고'!"
    },
    {
      id: "mc_32_2",
      page: 32,
      tag: "Tr. 32 · -(으)냐고/-느냐고",
      question: "직접 화법: \"찬물이 건강에 나빠요?\"\n➔ 시청자가 찬물이 건강에 (          ) 물으시는데요.",
      options: ["나쁘느냐고", "나쁘냐고", "나빠냐고", "나쁘이냐고"],
      correct: 1,
      explanation: "Câu 2 trang 32: '나쁘다' là Tính từ (A) không có patchim → gắn trực tiếp '-냐고' thành '나쁘냐고'."
    },
    {
      id: "mc_32_3",
      page: 32,
      tag: "Tr. 32 · -(으)냐고/-느냐고",
      question: "직접 화법: \"노인에게 좋은 운동은 무엇인가요?\"\n➔ 시청자가 노인에게 좋은 운동은 (          ) 물으시는데요.",
      options: ["무엇냐고", "무엇이냐고", "무엇느냐고", "무엇으냐고"],
      correct: 1,
      explanation: "Câu 3 trang 32: '무엇' là Danh từ (N) có patchim ㅅ → dùng 'N + 이냐고' thành '무엇이냐고'."
    },
    {
      id: "mc_32_4",
      page: 32,
      tag: "Tr. 32 · -(으)냐고/-느냐고",
      question: "직접 화법: \"살 빼는 약이 효과가 있어요?\"\n➔ 시청자가 살 빼는 약이 효과가 (          ) 물으시는데요.",
      options: ["있으냐고", "있느냐고", "있이냐고", "있냐고"],
      correct: 1,
      explanation: "Câu 5 trang 32: Với '있다/없다', sách giáo khoa chuẩn hóa chia theo '-느냐고' → '있느냐고' (giống hội thoại mẫu: '내일 같이 먹을 수 있느냐고 물어볼게요')."
    },
    {
      id: "mc_32_5",
      page: 32,
      tag: "Tr. 32 · -(으)냐고/-느냐고",
      question: "케빈 씨가 저한테 한국 친구가 (          ) 물었어요.",
      options: ["많느냐고", "많으냐고", "많이냐고", "많고 나서"],
      correct: 1,
      explanation: "Ví dụ chuẩn trang 32: '많다' là Tính từ (A) có patchim → dùng '-(으)냐고' thành '많으냐고'!"
    },

    // --- TRANG 59: V-았어야/었어야 했는데 (5 câu) ---
    {
      id: "mc_59_1",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      question: "늦어서 미안해. 좀 더 일찍 (          )…….",
      options: ["출발했기 때문에", "출발했어야 했는데", "출발하고 나서", "출발하느냐고"],
      correct: 1,
      explanation: "Hội thoại gốc trang 59: '늦어서 미안해. 좀 더 일찍 출발했어야 했는데…' (Xin lỗi vì muộn. Lẽ ra mình phải xuất phát sớm hơn...)."
    },
    {
      id: "mc_59_2",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      question: "어제 술을 많이 (          ) 너무 많이 마셨어요.",
      options: ["마시지 않았어야 했는데", "안 마셨어야 했는데", "마시지 말았어야 했는데", "마셨어야 했는데"],
      correct: 2,
      explanation: "Bẫy phủ định của '-았/었어야 했는데' (Ví dụ 4, Tr. 59)! Để nói 'Lẽ ra không nên làm gì' (hối tiếc vì đã lỡ làm), BẮT BUỘC dùng '-지 말았어야 했는데' → '마시지 말았어야 했는데'."
    },
    {
      id: "mc_59_3",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      question: "며칠 전이 동생 생일이었어요. 축하 전화를 했어야 했는데 (          ) 잊어버렸어요.",
      options: ["오래", "깜박", "자주", "먼저"],
      correct: 1,
      explanation: "Từ mới trọng tâm trang 59 (새 단어): '깜박' (bỗng dưng quên béng mất, lơ đãng) luôn đi cặp với '깜박 잊어버리다 / 깜박하다'."
    },
    {
      id: "mc_59_4",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      question: "두꺼운 코트를 (          ) 얇게 입어서 춥네요.",
      options: ["입었어야 했는데", "입지 말았어야 했는데", "입고 나서", "입기 때문에"],
      correct: 0,
      explanation: "Ví dụ chuẩn trang 59: '두꺼운 코트를 입었어야 했는데 얇게 입어서 춥네요.' (Lẽ ra phải mặc áo khoác dày nhưng lại mặc mỏng nên lạnh quá)."
    },
    {
      id: "mc_59_5",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      question: "은행이 문을 닫았어요. 좀 더 일찍 (          )…….",
      options: ["왔기 때문에", "왔어야 했는데", "오고 나서", "오느냐고"],
      correct: 1,
      explanation: "Ví dụ chuẩn trang 59: '은행이 문을 닫았어요. 좀 더 일찍 왔어야 했는데…' (Ngân hàng đóng cửa mất rồi. Lẽ ra phải đến sớm hơn chút nữa...)."
    },

    // --- TRANG 106: Từ vựng y tế / 문병 (5 câu) ---
    {
      id: "mc_106_1",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      question: "손에 상처가 나서 약국에서 연고를 사서 약을 (          ).",
      options: ["바르어요", "발라요", "붙여요", "맞아요"],
      correct: 1,
      explanation: "Trang 106: '약을 바르다' (bôi thuốc). Bẫy bất quy tắc 르: 바르다 + -아요 → '발라요'!"
    },
    {
      id: "mc_106_2",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      question: "어깨가 너무 결리고 아파서 어젯밤에 (          ).",
      options: ["파스를 붙였어요", "파스를 부쳤어요", "깁스를 맞았어요", "주사를 찍었어요"],
      correct: 0,
      explanation: "Trang 106: '파스를 붙이다' (dán cao dán) → quá khứ '파스를 붙였어요'. Cẩn thận bẫy chính tả '부치다' (gửi thư/đồ) vs '붙이다' (dán)!"
    },
    {
      id: "mc_106_3",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      question: "감기가 너무 심해서 병원에 가서 의사 선생님께 (          ).",
      options: ["주사를 바랐어요", "주사를 찍었어요", "주사를 맞았어요", "주사를 붙였어요"],
      correct: 2,
      explanation: "Trang 106: '주사를 맞다' (tiêm thuốc) → '주사를 맞아요 / 주사를 맞았어요'."
    },
    {
      id: "mc_106_4",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      question: "계단에서 넘어져서 발목이 너무 아파요. 뼈가 부러졌는지 확인하려고 병원에서 (          ).",
      options: ["엑스레이를 찍어요", "엑스레이를 맞아요", "엑스레이를 발라요", "엑스레이를 붙여요"],
      correct: 0,
      explanation: "Trang 106: '엑스레이를 찍다' (chụp X-quang) → '엑스레이를 찍어요'."
    },
    {
      id: "mc_106_5",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      question: "축구를 하다가 다리 뼈가 부러져서 한 달 동안 다리에 (          ).",
      options: ["파스를 했어요", "깁스를 했어요", "깁스를 맞았어요", "약을 찍었어요"],
      correct: 1,
      explanation: "Trang 106: '깁스를 하다' (bó bột) → '깁스를 했어요' (khi bị gãy xương tay/chân)."
    }
  ],

  // 3. BỘ 18 CÂU TỰ LUẬN ĐIỀN TỪ / CHUYỂN ĐỔI CÂU (GÕ TIẾNG HÀN - BÁM SÁT BÀI TẬP 5 TRANG)
  writingQuestions: [
    // Tr. 18 (3 câu)
    {
      id: "wr_18_1",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      instruction: "Dùng '-고 나서' hoàn thành câu theo tranh 1 trang 18 (청소하다 → 영화를 보다):",
      promptHtml: "A: 언제 영화를 볼 거예요?<br>B: [청소하다] ➔ <span class='wr-blank-mark'>( ___________ )</span> 영화를 볼 거예요.",
      hint: "Động từ '청소하다' bỏ '다' + '-고 나서'",
      accepted: ["청소하고 나서", "청소를 하고 나서"],
      displayAnswer: "청소하고 나서",
      fullSentence: "청소하고 나서 영화를 볼 거예요.",
      vi: "Tôi sẽ dọn dẹp xong rồi xem phim."
    },
    {
      id: "wr_18_2",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      instruction: "Dùng '-고 나서' hoàn thành câu theo tranh 3 trang 18 (이메일을 보내다 → 요리하다):",
      promptHtml: "A: 언제 요리할 거예요?<br>B: 이메일을 [보내다] ➔ 이메일을 <span class='wr-blank-mark'>( ___________ )</span> 요리할 거예요.",
      hint: "'보내다' + '-고 나서'",
      accepted: ["보내고 나서"],
      displayAnswer: "보내고 나서",
      fullSentence: "이메일을 보내고 나서 요리할 거예요.",
      vi: "Tôi sẽ gửi email xong rồi nấu ăn."
    },
    {
      id: "wr_18_3",
      page: 18,
      tag: "Tr. 18 · V-고 나서",
      instruction: "Dùng '-고 나서' điền dạng đúng của động từ '듣다' (Ví dụ trang 18):",
      promptHtml: "친구가 이야기를 [듣다] ➔ <span class='wr-blank-mark'>( ___________ )</span> 화를 냈어요.",
      hint: "Cẩn thận: '듣다' gặp '-고' KHÔNG đổi ㄷ thành ㄹ!",
      accepted: ["듣고 나서"],
      displayAnswer: "듣고 나서",
      fullSentence: "친구가 이야기를 듣고 나서 화를 냈어요.",
      vi: "Bạn tôi nghe câu chuyện xong thì đã nổi giận."
    },

    // Tr. 24 (4 câu)
    {
      id: "wr_24_1",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      instruction: "Bài tập 1 trang 24: Dùng '-기 때문에' nêu ưu điểm của máy tính bảng (펜이 있다):",
      promptHtml: "펜이 [있다] ➔ 펜이 <span class='wr-blank-mark'>( ___________ )</span> 메모를 쉽게 할 수 있습니다.",
      hint: "'있다' + '-기 때문에'",
      accepted: ["있기 때문에"],
      displayAnswer: "있기 때문에",
      fullSentence: "펜이 있기 때문에 메모를 쉽게 할 수 있습니다.",
      vi: "Vì có bút nên có thể ghi chú dễ dàng."
    },
    {
      id: "wr_24_2",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      instruction: "Bài tập 2 trang 24: Dùng '-기 때문에' nêu ưu điểm của điện thoại (배터리가 오래가다):",
      promptHtml: "배터리가 [오래가다] ➔ 배터리가 <span class='wr-blank-mark'>( ___________ )</span> 자주 충전할 필요가 없습니다.",
      hint: "'오래가다' + '-기 때문에'",
      accepted: ["오래가기 때문에"],
      displayAnswer: "오래가기 때문에",
      fullSentence: "배터리가 오래가기 때문에 자주 충전할 필요가 없습니다.",
      vi: "Vì pin dùng được lâu nên không cần phải sạc thường xuyên."
    },
    {
      id: "wr_24_3",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      instruction: "Bài tập 3 trang 24: Dùng '-기 때문에' nêu ưu điểm vali du lịch (가볍다):",
      promptHtml: "이 여행 가방은 [가볍다] ➔ <span class='wr-blank-mark'>( ___________ )</span> 여행할 때 편합니다.",
      hint: "Giữ nguyên ㅂ trước '-기 때문에'!",
      accepted: ["가볍기 때문에"],
      displayAnswer: "가볍기 때문에",
      fullSentence: "가볍기 때문에 여행할 때 편합니다.",
      vi: "Vì nhẹ nên rất tiện khi đi du lịch."
    },
    {
      id: "wr_24_4",
      page: 24,
      tag: "Tr. 24 · A/V-기 때문에",
      instruction: "Ví dụ trang 24: Chia QUÁ KHỨ của '만들다' với '-았/었기 때문에':",
      promptHtml: "이 과자는 좋은 재료로 [만들다 · quá khứ] ➔ <span class='wr-blank-mark'>( ___________ )</span> 믿을 수 있습니다.",
      hint: "만들다 + -었기 때문에",
      accepted: ["만들었기 때문에"],
      displayAnswer: "만들었기 때문에",
      fullSentence: "이 과자는 좋은 재료로 만들었기 때문에 믿을 수 있습니다.",
      vi: "Loại bánh này vì đã được làm bằng nguyên liệu tốt nên có thể tin tưởng."
    },

    // Tr. 32 (5 câu - đủ 5 câu hỏi bác sĩ trong sách!)
    {
      id: "wr_32_1",
      page: 32,
      tag: "Tr. 32 · Gián tiếp câu hỏi",
      instruction: "Câu 1 trang 32: Chuyển \"임신했을 때 커피 마셔도 되나요?\" sang gián tiếp:",
      promptHtml: "시청자가 임신했을 때 커피 마셔도 <span class='wr-blank-mark'>( ___________ )</span> 물으시는데요.",
      hint: "Động từ '되다' + '-느냐고'",
      accepted: ["되느냐고", "되냐고"],
      displayAnswer: "되느냐고",
      fullSentence: "시청자가 임신했을 때 커피를 마셔도 되느냐고 물으시는데요.",
      vi: "Khán giả hỏi rằng khi mang thai uống cà phê có được không ạ."
    },
    {
      id: "wr_32_2",
      page: 32,
      tag: "Tr. 32 · Gián tiếp câu hỏi",
      instruction: "Câu 2 trang 32: Chuyển \"찬물이 건강에 나빠요?\" sang gián tiếp:",
      promptHtml: "시청자가 찬물이 건강에 <span class='wr-blank-mark'>( ___________ )</span> 물으시는데요.",
      hint: "Tính từ '나쁘다' (không patchim) + '-냐고'",
      accepted: ["나쁘냐고"],
      displayAnswer: "나쁘냐고",
      fullSentence: "시청자가 찬물이 건강에 나쁘냐고 물으시는데요.",
      vi: "Khán giả hỏi rằng nước lạnh có hại cho sức khỏe không ạ."
    },
    {
      id: "wr_32_3",
      page: 32,
      tag: "Tr. 32 · Gián tiếp câu hỏi",
      instruction: "Câu 3 trang 32: Chuyển \"노인에게 좋은 운동은 무엇인가요?\" sang gián tiếp:",
      promptHtml: "시청자가 노인에게 좋은 운동은 <span class='wr-blank-mark'>( ___________ )</span> 물으시는데요.",
      hint: "Danh từ '무엇' (có patchim) + '-이냐고'",
      accepted: ["무엇이냐고", "뭐냐고"],
      displayAnswer: "무엇이냐고",
      fullSentence: "시청자가 노인에게 좋은 운동은 무엇이냐고 물으시는데요.",
      vi: "Khán giả hỏi rằng môn thể thao tốt cho người cao tuổi là gì ạ."
    },
    {
      id: "wr_32_4",
      page: 32,
      tag: "Tr. 32 · Gián tiếp câu hỏi",
      instruction: "Câu 4 trang 32 (Bẫy bất quy tắc ㄹ!): Chuyển \"인삼을 먹으면 오래 살아요?\" sang gián tiếp:",
      promptHtml: "시청자가 인삼을 먹으면 오래 <span class='wr-blank-mark'>( ___________ )</span> 물으시는데요.",
      hint: "Động từ '살다' gặp '-느냐고' → BỎ ㄹ!",
      accepted: ["사느냐고", "사냐고"],
      displayAnswer: "사느냐고",
      fullSentence: "시청자가 인삼을 먹으면 오래 사느냐고 물으시는데요.",
      vi: "Khán giả hỏi rằng nếu ăn nhân sâm thì có sống lâu không ạ."
    },
    {
      id: "wr_32_5",
      page: 32,
      tag: "Tr. 32 · Gián tiếp câu hỏi",
      instruction: "Câu 5 trang 32: Chuyển \"살 빼는 약이 효과가 있어요?\" sang gián tiếp:",
      promptHtml: "시청자가 살 빼는 약이 효과가 <span class='wr-blank-mark'>( ___________ )</span> 물으시는데요.",
      hint: "'있다' + '-느냐고'",
      accepted: ["있느냐고", "있냐고"],
      displayAnswer: "있느냐고",
      fullSentence: "시청자가 살 빼는 약이 효과가 있느냐고 물으시는데요.",
      vi: "Khán giả hỏi rằng thuốc giảm cân có hiệu quả không ạ."
    },

    // Tr. 59 (3 câu)
    {
      id: "wr_59_1",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      instruction: "Ví dụ 2 trang 59: Chia '준비하다' với '-았/었어야 했는데':",
      promptHtml: "음식이 모자라요. 음식을 많이 [준비하다] ➔ <span class='wr-blank-mark'>( ___________ )</span>…….",
      hint: "준비하다 → 준비했어야 했는데",
      accepted: ["준비했어야 했는데"],
      displayAnswer: "준비했어야 했는데",
      fullSentence: "음식이 모자라요. 음식을 많이 준비했어야 했는데…….",
      vi: "Đồ ăn bị thiếu rồi. Lẽ ra phải chuẩn bị nhiều đồ ăn hơn..."
    },
    {
      id: "wr_59_2",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      instruction: "Mẫu 보기 2 trang 59: Chia PHỦ ĐỊNH của '포기하다' (Lẽ ra đã không nên từ bỏ):",
      promptHtml: "저는 어렸을 때 수영 배우는 걸 포기했어요. [포기하다 · phủ định] ➔ <span class='wr-blank-mark'>( ___________ )</span>…….",
      hint: "Dùng mẫu phủ định '-지 말았어야 했는데'",
      accepted: ["포기하지 말았어야 했는데"],
      displayAnswer: "포기하지 말았어야 했는데",
      fullSentence: "포기하지 말았어야 했는데…….",
      vi: "Lẽ ra tôi đã không nên từ bỏ..."
    },
    {
      id: "wr_59_3",
      page: 59,
      tag: "Tr. 59 · V-았/었어야 했는데",
      instruction: "Mẫu 보기 1 trang 59: Điền dạng đúng của '축하 전화를 하다':",
      promptHtml: "며칠 전이 동생 생일이었어요. 축하 전화를 <span class='wr-blank-mark'>( ___________ )</span> 깜박 잊어버렸어요.",
      hint: "하다 → 했어야 했는데",
      accepted: ["했어야 했는데"],
      displayAnswer: "했어야 했는데",
      fullSentence: "축하 전화를 했어야 했는데 깜박 잊어버렸어요.",
      vi: "Lẽ ra tôi phải gọi điện chúc mừng nhưng lại quên béng mất."
    },

    // Tr. 106 (3 câu - gõ cụm từ y tế chia đuôi!)
    {
      id: "wr_106_1",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      instruction: "Trang 106: Điền cụm 'bôi thuốc' (약을 바르다) ở đuôi -아/어요 (chú ý bất quy tắc 르!):",
      promptHtml: "무릎에 상처가 나서 <span class='wr-blank-mark'>( ___________ )</span>.",
      hint: "약을 바르다 → 약을 발라요",
      accepted: ["약을 발라요", "약을 발랐어요"],
      displayAnswer: "약을 발라요",
      fullSentence: "무릎에 상처가 나서 약을 발라요.",
      vi: "Vì bị thương ở đầu gối nên tôi bôi thuốc."
    },
    {
      id: "wr_106_2",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      instruction: "Trang 106: Điền cụm 'đã dán cao dán' (파스를 붙이다) ở thì quá khứ -았/었어요:",
      promptHtml: "어깨가 아파서 <span class='wr-blank-mark'>( ___________ )</span>.",
      hint: "파스를 붙이다 → 파스를 붙였어요",
      accepted: ["파스를 붙였어요"],
      displayAnswer: "파스를 붙였어요",
      fullSentence: "어깨가 아파서 파스를 붙였어요.",
      vi: "Vì đau vai nên tôi đã dán cao dán."
    },
    {
      id: "wr_106_3",
      page: 106,
      tag: "Tr. 106 · 어휘 문병",
      instruction: "Trang 106: Điền cụm 'chụp X-quang' (엑스레이를 찍다) ở đuôi -아/어요:",
      promptHtml: "다리가 부러졌는지 보려고 병원에서 <span class='wr-blank-mark'>( ___________ )</span>.",
      hint: "엑스레이를 찍다 → 엑스레이를 찍어요",
      accepted: ["엑스레이를 찍어요", "엑스레이를 찍었어요"],
      displayAnswer: "엑스레이를 찍어요",
      fullSentence: "다리가 부러졌는지 보려고 병원에서 엑스레이를 찍어요.",
      vi: "Để xem chân có bị gãy không nên tôi chụp X-quang ở bệnh viện."
    }
  ],

  // 4. FLASHCARD TỪ VỰNG TRỌNG TÂM 5 TRANG (18 TỪ)
  flashcards: [
    { ko: "약을 바르다", vi: "bôi thuốc (약을 발라요 - bất quy tắc 르)", page: "Tr. 106", en: "to apply medicine", example: "상처에 약을 발라요." },
    { ko: "주사를 맞다", vi: "tiêm thuốc, chích thuốc (주사를 맞아요)", page: "Tr. 106", en: "to get an injection", example: "감기가 심해서 주사를 맞아요." },
    { ko: "파스를 붙이다", vi: "dán cao dán giảm đau (파스를 붙였어요)", page: "Tr. 106", en: "to put on a medical patch", example: "어깨가 아파서 파스를 붙였어요." },
    { ko: "엑스레이를 찍다", vi: "chụp X-quang (엑스레이를 찍어요)", page: "Tr. 106", en: "to have an x-ray taken", example: "병원에서 엑스레이를 찍어요." },
    { ko: "깁스를 하다", vi: "bó bột (깁스를 했어요)", page: "Tr. 106", en: "to wear a cast", example: "다리가 부러져서 깁스를 했어요." },
    { ko: "청소기", vi: "máy hút bụi", page: "Tr. 24", en: "vacuum cleaner", example: "이 청소기의 장점은 무엇입니까?" },
    { ko: "장점", vi: "ưu điểm, điểm mạnh", page: "Tr. 24", en: "advantage, pros", example: "가볍기 때문에 장점이 많습니다." },
    { ko: "줄", vi: "dây, dây điện, đường kẻ", page: "Tr. 24", en: "line, cord", example: "줄이 없기 때문에 편하게 청소할 수 있습니다." },
    { ko: "오래가다", vi: "dùng được lâu, bền lâu", page: "Tr. 24", en: "to last long", example: "배터리가 오래가기 때문에 좋습니다." },
    { ko: "충전하다", vi: "sạc pin, nạp", page: "Tr. 24", en: "to charge", example: "자주 충전할 필요가 없습니다." },
    { ko: "야채", vi: "rau củ", page: "Tr. 24", en: "vegetable", example: "여러 가지 야채가 들어 있기 때문에 건강에 좋습니다." },
    { ko: "시청자", vi: "khán giả truyền hình", page: "Tr. 32", en: "viewer", example: "시청자가 아침을 먹어야 되느냐고 물으시는데요." },
    { ko: "임신하다", vi: "mang thai, có bầu", page: "Tr. 32", en: "to get pregnant", example: "임신했을 때 커피 마셔도 되나요?" },
    { ko: "찬물", vi: "nước lạnh", page: "Tr. 32", en: "cold water", example: "찬물이 건강에 나쁘냐고 물으시는데요." },
    { ko: "인삼", vi: "nhân sâm", page: "Tr. 32", en: "ginseng", example: "인삼을 먹으면 오래 사느냐고 물으시는데요." },
    { ko: "살을 빼다", vi: "giảm cân", page: "Tr. 32", en: "to lose weight", example: "살 빼는 약이 효과가 있느냐고 물으시는데요." },
    { ko: "효과", vi: "hiệu quả, tác dụng", page: "Tr. 32", en: "effect", example: "이 약은 효과가 아주 좋습니다." },
    { ko: "깜박", vi: "bỗng quên béng mất, lơ đãng", page: "Tr. 59", en: "slip of the mind", example: "축하 전화를 했어야 했는데 깜박 잊어버렸어요." }
  ]
};
