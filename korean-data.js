// Dữ liệu bài học Giáo trình Tiếng Hàn Seoul (Seoul National University Korean)
// Hệ thống hỗ trợ bài học Seoul 3A và Seoul 3B

window.KOREAN_COURSES = {
  "3b": {
    name: "Seoul Korean 3B",
    description: "Giáo trình Tiếng Hàn Seoul Trung cấp 3B",
    lessons: {
      "10": {
        id: "10",
        course: "3b",
        titleKo: "결혼하려면 아직 멀었어요",
        titleVi: "Còn lâu mới kết hôn",
        topic: "결혼과 인생 계획 (Hôn nhân & Kế hoạch cuộc đời)",
        summary: "Học cách diễn đạt dự định, điều kiện mục đích -(으)려면, diễn tả mốc thời gian còn xa -(으)려면 멀었다 và hồi tưởng trải nghiệm -더라고요.",
        
        // --- 1. NGỮ PHÁP TRỌNG TÂM ---
        grammar: [
          {
            id: "g1",
            title: "-(으)려면",
            meaning: "Nếu muốn... thì (phải / nên / cần)...",
            explanation: "Là dạng rút gọn của '-(으)려고 하면', diễn tả một giả định mục đích hoặc ý định. Vế trước là mục đích muốn đạt được, vế sau thường đi kèm với các biểu hiện mang tính bắt buộc, khuyên nhủ hoặc điều kiện cần thiết như: -아/어야 하다/되다 (phải), -(으)세요 (hãy), -(으)면 좋다 (nếu... thì tốt), -(으)ㄹ 필요가 있다 (cần thiết).",
            conjugation: [
              { type: "Động từ kết thúc bằng Nguyên âm hoặc 'ㄹ'", rule: "+ -려면", example: "가다 → 가려면, 만들다 → 만들려면, 살다 → 살려면" },
              { type: "Động từ kết thúc bằng Phụ âm (có patchim)", rule: "+ -으려면", example: "먹다 → 먹으려면, 읽다 → 읽으려면, 찾다 → 찾으려면" },
              { type: "Bất quy tắc ㄷ, ㅂ, ㅅ", rule: "Biến đổi patchim trước khi cộng", example: "듣다 → 들으려면, 돕다 → 도우려면, 짓다 → 지으려면" }
            ],
            notes: "Khác với '-(으)려고' (chỉ mục đích đơn thuần, vế sau KHÔNG dùng câu mệnh lệnh hay rủ rê), vế sau của '-(으)려면' thường xuyên dùng câu khuyên bảo hoặc chỉ ra điều kiện tiên quyết.",
            examples: [
              { ko: "한국 회사에 취업하려면 한국어 말하기를 잘해야 해요.", vi: "Nếu muốn xin việc vào công ty Hàn Quốc thì phải nói tiếng Hàn thật tốt." },
              { ko: "좋은 집을 구하려면 발품을 많이 팔아야 해요.", vi: "Nếu muốn tìm được căn nhà ưng ý thì phải chịu khó đi xem nhiều nơi." },
              { ko: "건강을 유지하려면 매일 꾸준히 운동을 하세요.", vi: "Nếu muốn duy trì sức khỏe thì hãy tập thể dục đều đặn mỗi ngày." }
            ],
            quickQuiz: {
              question: "한국에서 좋은 직장을 (구하다) _____ 자격증을 따야 합니다.",
              questionVi: "Nếu muốn tìm được công việc tốt ở Hàn Quốc thì phải lấy chứng chỉ.",
              options: ["구하려고", "구하려면", "구하니까", "구하는데"],
              correctIndex: 1,
              explanation: "Vế sau có '자격증을 따야 합니다' (phải lấy chứng chỉ) thể hiện điều kiện bắt buộc để đạt mục đích, nên dùng '구하려면'."
            }
          },
          {
            id: "g2",
            title: "-(으)려면 멀었다",
            meaning: "Còn lâu mới... / Còn xa mới tới lúc...",
            explanation: "Dùng để diễn tả một mục tiêu, kế hoạch hoặc thời điểm nào đó còn ở rất xa trong tương lai, cần nhiều thời gian hoặc nỗ lực nữa mới có thể đạt được. Thường đi kèm với '아직' (vẫn còn).",
            conjugation: [
              { type: "Động từ không patchim hoặc có 'ㄹ'", rule: "+ -려면 멀다 (멀었어요)", example: "결혼하다 → 결혼하려면 멀었어요, 졸업하다 → 졸업하려면 멀었어요" },
              { type: "Động từ có patchim", rule: "+ -으려면 멀다 (멀었어요)", example: "끝나다 → 끝나려면 멀었어요, 도착하다 → 도착하려면 멀었어요" }
            ],
            notes: "Cũng có thể dùng dạng quá khứ '멀었습니다 / 멀었어요' để nhấn mạnh khoảng cách hiện tại so với mục tiêu.",
            examples: [
              { ko: "A: 언제 결혼해요? — B: 결혼하려면 아직 멀었어요. 돈부터 모아야 해요.", vi: "A: Khi nào bạn kết hôn? — B: Còn lâu mới cưới. Phải gom tiền trước đã." },
              { ko: "A: 한국어 실력이 많이 늘었네요! — B: 아니에요. 한국 사람처럼 말하려면 아직 멀었어요.", vi: "A: Trình độ tiếng Hàn tiến bộ nhiều nhỉ! — B: Đâu có, muốn nói như người Hàn thì còn xa lắm." },
              { ko: "퇴근 시간이 되려면 아직 두 시간이나 남았어요.", vi: "Còn tận 2 tiếng nữa mới đến giờ tan làm." }
            ],
            quickQuiz: {
              question: "A: '보고서 다 썼어요?' — B: '아니요, 자료가 부족해서 다 _____ 아직 멀었어요.'",
              questionVi: "A: 'Viết xong báo cáo chưa?' — B: 'Chưa, vì thiếu tài liệu nên còn lâu mới viết xong.'",
              options: ["쓰면", "쓰느라고", "쓰려면", "쓰도록"],
              correctIndex: 2,
              explanation: "Đi với '아직 멀었어요' để diễn tả việc hoàn thành báo cáo còn lâu mới xong, dùng '쓰려면 아직 멀었어요'."
            }
          },
          {
            id: "g3",
            title: "-더라고(요)",
            meaning: "Tôi thấy rằng... / Hóa ra là... / Nghe/nhận ra là...",
            explanation: "Dùng khi người nói hồi tưởng và chia sẻ lại cho người nghe về một sự thật, tình huống hoặc trải nghiệm mà chính bản thân đã trực tiếp chứng kiến, cảm nhận hoặc trải qua trong quá khứ.",
            conjugation: [
              { type: "Động từ & Tính từ", rule: "+ -더라고요", example: "크다 → 크더라고요, 맛있다 → 맛있더라고요, 가다 → 가더라고요" },
              { type: "Danh từ", rule: "+ (이)더라고요", example: "학생 → 학생이더라고요, 의사 → 의사더라고요" },
              { type: "Thì quá khứ (đã hoàn thành)", rule: "+ -았/었더라고요", example: "이미 떠났다 → 이미 떠났더라고요" }
            ],
            notes: "Chủ ngữ của câu kể trực tiếp không được là ngôi thứ nhất 'tôi' (trừ khi nói về cảm xúc nội tâm trong quá khứ của chính mình). Dùng để chia sẻ thông tin mới mẻ đối với người nghe.",
            examples: [
              { ko: "지난 주말에 친구 결혼식에 갔는데 신랑 신부가 정말 잘 어울리더라고요.", vi: "Cuối tuần trước tôi đi đám cưới bạn, thấy cô dâu chú rể thật sự rất đẹp đôi." },
              { ko: "한국에서 신혼집을 구하는 게 생각보다 어렵더라고요.", vi: "Tôi thấy việc tìm nhà tân hôn ở Hàn Quốc khó hơn tôi tưởng nhiều." },
              { ko: "민호 씨 약혼녀를 만나 봤는데 성격이 정말 밝더라고요.", vi: "Tôi đã gặp vợ sắp cưới của Minho rồi, tính tình cô ấy rất hoạt bát, vui vẻ." }
            ],
            quickQuiz: {
              question: "어제 새로 생긴 한국 식당에 가 봤는데 음식이 정말 _____.",
              questionVi: "Hôm qua tôi có ghé nhà hàng Hàn Quốc mới mở, đồ ăn thấy thật sự rất ngon.",
              options: ["맛있더라고요", "맛있으려면", "맛있기 때문에", "맛있으니까"],
              correctIndex: 0,
              explanation: "Hồi tưởng lại trải nghiệm thực tế hôm qua khi đến ăn tại nhà hàng, dùng '-더라고요'."
            }
          }
        ],

        // --- 2. TỪ VỰNG THEO CHỦ ĐỀ & FLASHCARD ---
        vocabulary: [
          {
            category: "Chuẩn bị hôn nhân (결혼 준비)",
            words: [
              {
                ko: "결혼식",
                hanja: "結婚式",
                en: "wedding ceremony",
                vi: "lễ cưới, đám cưới",
                image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80",
                examples: [
                  { ko: "다음 달에 친한 친구 결혼식에 참석할 예정이에요.", vi: "Tháng sau tôi dự định sẽ tham dự lễ cưới của một người bạn thân." },
                  { ko: "결혼식을 호텔 예식장에서 아주 성대하게 올렸어요.", vi: "Hôn lễ đã được tổ chức rất long trọng tại hội trường tiệc cưới khách sạn." }
                ]
              },
              {
                ko: "청첩장",
                hanja: "請牒狀",
                en: "wedding invitation card",
                vi: "thiệp mời cưới",
                examples: [
                  { ko: "친구들에게 직접 만나서 청첩장을 돌렸어요.", vi: "Tôi đã gặp mặt trực tiếp bạn bè để phát thiệp mời cưới." },
                  { ko: "청첩장 디자인이 깔끔하고 세련돼서 마음에 들어요.", vi: "Mẫu thiết kế thiệp cưới vừa trang nhã vừa tinh tế nên tôi rất ưng ý." }
                ]
              },
              {
                ko: "예식장",
                hanja: "禮式場",
                en: "wedding hall",
                vi: "hội trường cưới, trung tâm tiệc cưới",
                examples: [
                  { ko: "인기 있는 예식장은 적어도 반년 전에는 예약해야 해요.", vi: "Hội trường cưới nổi tiếng thì phải đặt chỗ trước ít nhất nửa năm." },
                  { ko: "지하철역에서 가까운 예식장을 잡아서 손님들이 오기 편해요.", vi: "Chúng tôi đã chọn hội trường cưới gần ga tàu điện ngầm nên khách đến rất tiện." }
                ]
              },
              {
                ko: "상견례",
                hanja: "相見禮",
                en: "formal meeting between both families",
                vi: "lễ ra mắt hai bên gia đình",
                examples: [
                  { ko: "지난주에 조용한 한정식집에서 양가 상견례를 마쳤어요.", vi: "Tuần trước chúng tôi đã hoàn tất lễ ra mắt hai họ tại một quán ăn truyền thống yên tĩnh." },
                  { ko: "양가 부모님을 처음 뵙는 상견례 자리라 무척 긴장되었어요.", vi: "Vì là buổi ra mắt gặp bố mẹ hai bên lần đầu nên tôi đã vô cùng hồi hộp." }
                ]
              },
              {
                ko: "신혼여행",
                hanja: "新婚旅行",
                en: "honeymoon trip",
                vi: "chuyến du lịch tuần trăng mật",
                examples: [
                  { ko: "신혼여행지로 따뜻하고 경치 좋은 휴양지를 알아보고 있어요.", vi: "Chúng tôi đang tìm hiểu điểm trăng mật là một khu nghỉ dưỡng ấm áp và cảnh đẹp." },
                  { ko: "결혼식을 마치자마자 곧바로 신혼여행을 떠났어요.", vi: "Vừa xong đám cưới là đôi vợ chồng trẻ đã lên đường đi tuần trăng mật ngay." }
                ]
              },
              {
                ko: "신혼집",
                hanja: "新婚집",
                en: "newlyweds' home",
                vi: "nhà tân hôn",
                examples: [
                  { ko: "두 사람의 직장 중간쯤에 아늑한 신혼집을 마련했어요.", vi: "Chúng tôi đã chuẩn bị một căn nhà tân hôn ấm cúng ở khoảng giữa chỗ làm của hai người." },
                  { ko: "요즘은 집값이 너무 비싸서 신혼집 구하기가 정말 어려워요.", vi: "Dạo này giá nhà đắt đỏ quá nên việc tìm mua nhà tân hôn thật sự rất khó." }
                ]
              },
              {
                ko: "혼수",
                hanja: "婚需",
                en: "marriage articles / wedding household items",
                vi: "đồ sính lễ, đồ dùng mua sắm cho tổ ấm mới",
                examples: [
                  { ko: "신혼집에 들어갈 혼수를 장만하느라 주말마다 바빠요.", vi: "Cuối tuần nào tôi cũng bận rộn vì phải sắm sửa đồ dùng nội thất cho nhà mới." },
                  { ko: "혼수 비용 부담을 줄이기 위해 꼭 필요한 가전제품만 샀어요.", vi: "Để giảm bớt gánh nặng chi phí sắm sửa, chúng tôi chỉ mua các thiết bị điện máy thiết yếu." }
                ]
              },
              {
                ko: "주례",
                hanja: "主禮",
                en: "marriage officiant / presider",
                vi: "chủ hôn (người chủ trì nghi thức lễ cưới)",
                examples: [
                  { ko: "존경하는 대학교 은사님께 주례를 정중히 부탁드렸어요.", vi: "Tôi đã trịnh trọng kính nhờ người thầy đại học đáng kính làm chủ hôn cho lễ cưới." },
                  { ko: "요즘 젊은 부부들은 주례 없는 결혼식을 선호하기도 해요.", vi: "Nhiều cặp vợ chồng trẻ ngày nay lại ưa chuộng kiểu đám cưới không cần chủ hôn." }
                ]
              }
            ]
          },
          {
            category: "Kế hoạch cuộc đời & Cuộc sống độc lập (인생 계획 & 독립)",
            words: [
              {
                ko: "자리를 잡다",
                hanja: "",
                en: "to settle down / establish oneself",
                vi: "ổn định công việc, có chỗ đứng vững vàng",
                examples: [
                  { ko: "직장에서 어느 정도 자리를 잡은 후에 결혼하고 싶어요.", vi: "Tôi muốn ổn định vị trí ở công ty thêm một thời gian rồi mới tính đến chuyện kết hôn." },
                  { ko: "그는 끊임없는 노력 끝에 업계에서 확고하게 자리를 잡았어요.", vi: "Sau bao nỗ lực không ngừng nghỉ, anh ấy đã tạo dựng được chỗ đứng vững chắc trong ngành." }
                ]
              },
              {
                ko: "돈을 모으다",
                hanja: "",
                en: "to save up money",
                vi: "tiết kiệm tiền, tích lũy tiền bạc",
                examples: [
                  { ko: "내 집 마련을 목표로 매달 월급의 절반을 저축하며 돈을 모아요.", vi: "Với mục tiêu tậu được nhà riêng, mỗi tháng tôi đều trích một nửa lương để gom tiền." },
                  { ko: "목돈을 모으려면 평소에 작은 낭비부터 줄여야 해요.", vi: "Nếu muốn tích lũy được khoản tiền lớn thì thường ngày phải cắt giảm những khoản lãng phí nhỏ." }
                ]
              },
              {
                ko: "독립하다",
                hanja: "獨立하다",
                en: "to become independent / move out",
                vi: "tự lập, dọn ra ở riêng",
                examples: [
                  { ko: "대학교를 졸업하고 취직하면서 부모님 곁을 떠나 독립했어요.", vi: "Sau khi tốt nghiệp đại học và đi làm, tôi đã dọn ra ở riêng tự lập khỏi bố mẹ." },
                  { ko: "경제적으로 완전히 독립하려면 스스로 생활비를 감당해야 해요.", vi: "Muốn hoàn toàn độc lập về kinh tế thì phải tự mình gánh vác mọi sinh hoạt phí." }
                ]
              },
              {
                ko: "취업하다",
                hanja: "就業하다",
                en: "to get a job / find employment",
                vi: "xin được việc làm, vào làm việc",
                examples: [
                  { ko: "오랜 구직 활동 끝에 원하던 무역 회사에 드디어 취업했어요.", vi: "Sau chuỗi ngày dài tìm việc, cuối cùng tôi cũng được nhận vào công ty thương mại mơ ước." },
                  { ko: "외국계 기업에 취업하려면 어학 점수와 실무 경험이 중요해요.", vi: "Nếu muốn xin vào công ty có vốn nước ngoài thì điểm ngoại ngữ và kinh nghiệm thực tế rất quan trọng." }
                ]
              },
              {
                ko: "계획을 세우다",
                hanja: "計劃을 세우다",
                en: "to make a plan",
                vi: "lập kế hoạch",
                examples: [
                  { ko: "새해가 되면 한 해 동안 실천할 구체적인 계획을 세워요.", vi: "Cứ mỗi dịp năm mới sang, tôi lại lập ra những kế hoạch cụ thể để thực hiện suốt cả năm." },
                  { ko: "시간을 낭비하지 않으려면 하루 일과 계획을 꼼꼼히 세워야 해요.", vi: "Nếu không muốn lãng phí thời gian thì phải lên kế hoạch kỹ càng cho từng công việc trong ngày." }
                ]
              },
              {
                ko: "마련하다",
                hanja: "",
                en: "to prepare / arrange / purchase",
                vi: "chuẩn bị, sắm sửa, tậu (nhà cửa, đồ đạc)",
                examples: [
                  { ko: "열심히 일해서 드디어 가족과 함께 살 아파트를 마련했어요.", vi: "Làm việc chăm chỉ, cuối cùng tôi đã tậu được căn hộ chung cư để cùng sống với gia đình." },
                  { ko: "멀리서 찾아온 손님을 위해 정성껏 식사를 마련했어요.", vi: "Tôi đã chu đáo chuẩn bị một bữa cơm thịnh soạn để chiêu đãi người bạn từ phương xa tới." }
                ]
              },
              {
                ko: "안정되다",
                hanja: "安定되다",
                en: "to become stable / settled",
                vi: "trở nên ổn định, vững chắc",
                examples: [
                  { ko: "수입이 안정되니까 미래에 대한 불안감이 훨씬 줄어들었어요.", vi: "Khi thu nhập dần đi vào ổn định, nỗi bất an về tương lai đã giảm đi rất nhiều." },
                  { ko: "치료를 꾸준히 받아서 환자의 건강 상태가 많이 안정되었어요.", vi: "Được điều trị đều đặn nên tình trạng sức khỏe của bệnh nhân đã ổn định hơn nhiều." }
                ]
              },
              {
                ko: "적성에 맞다",
                hanja: "適性에 맞다",
                en: "to suit one's aptitude",
                vi: "hợp với tố chất, năng khiếu của mình",
                examples: [
                  { ko: "지금 하는 일이 제 적성에 아주 잘 맞아서 매일 출근하는 게 즐거워요.", vi: "Công việc hiện tại rất hợp năng khiếu nên mỗi ngày đi làm đối với tôi đều là một niềm vui." },
                  { ko: "직업을 선택할 때는 연봉도 중요하지만 적성에 맞는지 먼저 고려해야 해요.", vi: "Khi chọn nghề, lương bổng tuy quan trọng nhưng trước hết phải xem có hợp tố chất của mình không." }
                ]
              }
            ]
          },
          {
            category: "Tâm lý & Tình huống (심리 및 표현)",
            words: [
              {
                ko: "부담스럽다",
                hanja: "負擔스럽다",
                en: "to feel burdened / pressured",
                vi: "cảm thấy áp lực, nặng nề, gánh nặng",
                examples: [
                  { ko: "결혼식 준비 비용이 생각했던 예산보다 훨씬 많이 들어 부담스러워요.", vi: "Chi phí chuẩn bị đám cưới vượt quá ngân sách dự kiến nên tôi cảm thấy rất áp lực." },
                  { ko: "친하지 않은 사람에게 너무 값비싼 선물을 받으면 다소 부담스러워요.", vi: "Nhận món quà quá đắt tiền từ người chưa thân thiết thì cảm thấy khá là ngượng ngùng và gánh nặng." }
                ]
              },
              {
                ko: "부럽다",
                hanja: "",
                en: "to be envious / admire",
                vi: "ngưỡng mộ, ghen tị (tích cực)",
                examples: [
                  { ko: "여유롭게 세계 여행을 다니며 사는 친구를 보면 정말 부러워요.", vi: "Nhìn người bạn sống thảnh thơi đi du lịch khắp thế giới, tôi thật sự rất ngưỡng mộ." },
                  { ko: "자신이 좋아하는 일을 직업으로 가진 사람이 가장 부러워요.", vi: "Tôi ngưỡng mộ nhất là những người biến được niềm đam mê thành nghề nghiệp mưu sinh." }
                ]
              },
              {
                ko: "서두르다",
                hanja: "",
                en: "to rush / hurry",
                vi: "vội vàng, gấp gáp, giục giã",
                examples: [
                  { ko: "주말에는 예식장이 붐비니까 서둘러서 출발해야 늦지 않아요.", vi: "Cuối tuần hội trường cưới đông đúc lắm nên phải khẩn trương xuất phát kẻo muộn." },
                  { ko: "인생의 중대한 결정을 내릴 때는 너무 서두르지 않는 것이 좋아요.", vi: "Khi đưa ra những quyết định hệ trọng của cuộc đời thì tốt nhất không nên quá vội vàng." }
                ]
              },
              {
                ko: "미루다",
                hanja: "",
                en: "to postpone / put off",
                vi: "trì hoãn, hoãn lại sang lúc khác",
                examples: [
                  { ko: "오늘 해야 할 중요한 공부를 자꾸 내일로 미루지 마세요.", vi: "Đừng có liên tục trì hoãn việc học quan trọng hôm nay sang tận ngày mai." },
                  { ko: "경제적인 사정 때문에 결혼식을 내년 봄으로 미루기로 했어요.", vi: "Vì điều kiện kinh tế nên chúng tôi đã quyết định dời ngày cưới sang mùa xuân năm sau." }
                ]
              },
              {
                ko: "혼기가 차다",
                hanja: "婚期가 차다",
                en: "to reach marriageable age",
                vi: "đến tuổi cập kê / đến tuổi kết hôn",
                examples: [
                  { ko: "나이가 서른을 넘고 혼기가 차니 친척들이 결혼 이야기를 자주 꺼내요.", vi: "Tuổi đã ngoài ba mươi và đến tuổi lập gia đình nên họ hàng cứ hay nhắc đến chuyện cưới xin." },
                  { ko: "혼기가 찼다고 해서 조급한 마음에 서둘러 결혼할 필요는 없어요.", vi: "Dù đã đến tuổi cập kê thì cũng không việc gì phải nóng vội cưới vội cưới vàng." }
                ]
              }
            ]
          }
        ],

        // --- 3. ĐỐI THOẠI & LUYỆN NGHE ---
        dialogues: [
          {
            title: "대화 1 · Minho và Jisu trò chuyện về chuyện kết hôn",
            audioText: "민호 씨, 이번 주말에 영수 씨 결혼식에 갈 거지요? 네, 가야지요. 영수 씨가 벌써 결혼을 하다니 믿기지 않아요. 그러게요. 민호 씨는 결혼할 계획이 아직 없어요? 저요? 저는 결혼하려면 아직 멀었어요. 왜요? 요즘 좋은 사람 만난다고 들었는데요. 만나는 사람은 있지만, 결혼하려면 먼저 직장에서 자리도 잡고 돈도 더 모아야 하거든요. 하긴 요즘은 신혼집 마련하는 것도 보통 일이 아니더라고요. 맞아요. 그래서 서두르지 않고 차근차근 준비하려고요.",
            lines: [
              { speaker: "지수", ko: "민호 씨, 이번 주말에 영수 씨 결혼식에 갈 거지요?", vi: "Minho à, cuối tuần này anh có đi đám cưới anh Youngsoo không?" },
              { speaker: "민호", ko: "네, 가야지요. 영수 씨가 벌써 결혼을 하다니 믿기지 않아요.", vi: "Có chứ, phải đi chứ. Youngsoo đã cưới rồi cơ à, thật khó tin ghê." },
              { speaker: "지수", ko: "그러게요. 민호 씨는 결혼할 계획이 아직 없어요?", vi: "Công nhận đấy. Minho vẫn chưa có kế hoạch kết hôn à?" },
              { speaker: "민호", ko: "저요? 저는 결혼하려면 아직 멀었어요.", vi: "Tôi á? Tôi thì còn lâu mới cưới được." },
              { speaker: "지수", ko: "왜요? 요즘 좋은 사람 만난다고 들었는데요.", vi: "Sao thế? Dạo này tôi nghe bảo anh đang quen người tốt lắm mà." },
              { speaker: "민호", ko: "만나는 사람은 있지만, 결혼하려면 먼저 직장에서 자리도 잡고 돈도 더 모아야 하거든요.", vi: "Người yêu thì có rồi, nhưng nếu muốn cưới thì trước hết phải ổn định công việc và tiết kiệm thêm tiền nữa." },
              { speaker: "지수", ko: "하긴 요즘은 신혼집 마련하는 것도 보통 일이 아니더라고요.", vi: "Cũng phải, dạo này tôi thấy việc chuẩn bị nhà tân hôn cũng chẳng phải chuyện vừa đâu." },
              { speaker: "민호", ko: "맞아요. 그래서 서두르지 않고 차근차근 준비하려고요.", vi: "Đúng thế. Vì vậy tôi định không vội mà cứ chuẩn bị từng bước một thôi." }
            ],
            comprehension: [
              {
                question: "민호 씨는 왜 아직 결혼할 계획이 없다고 했습니까?",
                options: [
                  "만나는 사람이 전혀 없어서",
                  "직장에서 자리를 잡고 돈을 더 모아야 해서",
                  "부모님이 결혼을 반대하셔서",
                  "해외로 유학을 갈 예정이라서"
                ],
                correctIndex: 1,
                explanation: "Minho nói: '결혼하려면 먼저 직장에서 자리도 잡고 돈도 더 모아야 하거든요.'"
              },
              {
                question: "지수 씨가 말한 '보통 일이 아니더라고요'의 의미로 알맞은 것은?",
                options: [
                  "아주 쉽고 간단한 일이다",
                  "누구나 다 하는 흔한 일이다",
                  "생각보다 어렵고 부담스러운 일이다",
                  "별로 중요하지 않은 일이다"
                ],
                correctIndex: 2,
                explanation: "'보통 일이 아니다' là thành ngữ chỉ việc rất khó khăn, không hề đơn giản."
              }
            ]
          },
          {
            title: "대화 2 · Michael và Yuna nói về việc chuẩn bị đám cưới",
            audioText: "유나 씨, 요즘 결혼 준비하느라 많이 바쁘지요? 네, 신경 쓸 게 한두 가지가 아니에요. 지난주에 상견례를 끝냈는데 정말 긴장되더라고요. 이제 예식장도 잡고 청첩장도 돌려야겠네요? 네, 인기 있는 예식장을 예약하려면 적어도 6개월 전에는 서둘러야 하더라고요. 겨우 마음에 드는 곳을 잡았어요. 신혼여행지는 결정했어요? 제주도로 가기로 했어요. 요즘 해외로 나가려면 준비할 것도 많고 비행기표도 비싸서요. 잘 생각하셨네요. 힘들겠지만 하나씩 잘 준비해 보세요!",
            lines: [
              { speaker: "마이클", ko: "유나 씨, 요즘 결혼 준비하느라 많이 바쁘지요?", vi: "Yuna ơi, dạo này bạn bận rộn chuẩn bị đám cưới lắm đúng không?" },
              { speaker: "유나", ko: "네, 신경 쓸 게 한두 가지가 아니에요. 지난주에 상견례를 끝냈는데 정말 긴장되더라고요.", vi: "Vâng, có đủ thứ việc phải bận tâm. Tuần trước em vừa làm lễ ra mắt hai họ xong, công nhận hồi hộp ghê cơ." },
              { speaker: "마이클", ko: "이제 예식장도 잡고 청첩장도 돌려야겠네요?", vi: "Thế giờ chắc phải đặt nhà hàng tiệc cưới rồi gửi thiệp mời nhỉ?" },
              { speaker: "유나", ko: "네, 인기 있는 예식장을 예약하려면 적어도 6개월 전에는 서둘러야 하더라고요. 겨우 마음에 드는 곳을 잡았어요.", vi: "Dạ vâng, nếu muốn đặt được hội trường cưới hot thì phải nhanh tay trước ít nhất 6 tháng lận. Mãi em mới giữ được chỗ ưng ý đấy." },
              { speaker: "마이클", ko: "신혼여행지는 결정했어요?", vi: "Thế đã chốt điểm đi tuần trăng mật chưa?" },
              { speaker: "유나", ko: "제주도로 가기로 했어요. 요즘 해외로 나가려면 준비할 것도 많고 비행기표도 비싸서요.", vi: "Tụi em quyết định đi đảo Jeju. Dạo này nếu muốn ra nước ngoài thì vừa nhiều thủ tục mà vé máy bay cũng đắt nữa." },
              { speaker: "마이클", ko: "잘 생각하셨네요. 힘들겠지만 하나씩 잘 준비해 보세요!", vi: "Tính thế chuẩn đấy. Dù vất vả nhưng hãy chuẩn bị thật chu đáo từng bước nhé!" }
            ],
            comprehension: [
              {
                question: "유나 씨는 왜 신혼여행지를 제주도로 정했습니까?",
                options: [
                  "해외여행을 원래 싫어해서",
                  "해외로 나가려면 준비할 것도 많고 비행기표도 비싸서",
                  "제주도에 친척 집이 있어서",
                  "휴가 기간이 하루밖에 안 돼서"
                ],
                correctIndex: 1,
                explanation: "Yuna nói: '요즘 해외로 나가려면 준비할 것도 많고 비행기표도 비싸서요.'"
              }
            ]
          }
        ],

        // --- 4. LUYỆN NÓI (SPEAKING) ---
        speaking: {
          title: "Nói về Mục tiêu và Kế hoạch Cuộc đời",
          guide: "Hãy thực hành trả lời 3 câu hỏi dưới đây trong vòng 1-2 phút. Hãy sử dụng mẫu câu '-(으)려면' và '-더라고요' ít nhất một lần.",
          prompts: [
            "1. 앞으로 3년 안에 꼭 이루고 싶은 인생의 목표는 무엇입니까? (Trong 3 năm tới, mục tiêu cuộc đời quan trọng nhất bạn muốn đạt được là gì?)",
            "2. 그 목표를 이루려면 지금부터 무엇을 준비해야 합니까? (Nếu muốn đạt được mục tiêu đó thì từ bây giờ phải chuẩn bị những gì?)",
            "3. 혼자 독립하거나 결혼하는 것에 대해 어떻게 생각합니까? (Bạn nghĩ thế nào về việc sống độc lập hoặc kết hôn?)"
          ],
          sampleAnswer: "저는 앞으로 3년 안에 제 전공 분야에서 전문성을 인정받고, 회사에서 자리를 잡고 싶습니다. 자리를 잡으려면 매일 업무 관련 지식을 꾸준히 공부하고 외국어 실력도 더 키워야 합니다. 그리고 독립하려면 먼저 신혼집이나 방을 구할 수 있는 보증금을 모아야 하더라고요. 그래서 올해부터는 불필요한 지출을 줄이고 매달 꾸준히 저축하려고 합니다."
        },

        // --- 5. ĐỌC HIỂU & VIẾT (READING & WRITING) ---
        reading: {
          title: "Đọc hiểu: Thay đổi trong nhận thức về hôn nhân của giới trẻ Hàn Quốc",
          passage: "과거 한국 사회에서는 혼기가 차면 당연히 결혼을 해야 한다고 생각했습니다. 하지만 요즘 20대와 30대 젊은 층에서는 '결혼은 필수가 아니라 선택'이라고 생각하는 사람들이 크게 늘어났습니다. 실제로 통계청 조사에 따르면, 결혼하지 않고 혼자 사는 1인 가구의 비율이 계속 증가하고 있습니다.\n\n젊은이들이 결혼을 미루거나 포기하는 가장 큰 이유는 경제적인 부담 때문입니다. 특히 서울과 수도권에서 신혼집을 마련하려면 수억 원의 돈이 필요하기 때문에 부모님의 도움 없이는 결혼하기가 매우 어렵더라고요. 또한 취업 경쟁이 치열해지면서 안정된 일자리를 구하는 시기가 늦어지는 것도 큰 원인 중 하나입니다. 전문가들은 청년들이 안심하고 가정을 꾸리려면 주거 지원과 안정적인 일자리 정책이 시급하다고 지적합니다.",
          questions: [
            {
              question: "요즘 한국 젊은이들이 결혼을 미루는 가장 큰 이유는 무엇입니까?",
              options: [
                "결혼식 문화가 재미없어서",
                "신혼집 마련과 경제적인 부담 때문에",
                "해외여행을 자유롭게 다니기 위해서",
                "부모님이 결혼을 허락하지 않아서"
              ],
              correctIndex: 1,
              explanation: "Bài đọc nêu: '젊은이들이 결혼을 미루거나 포기하는 가장 큰 이유는 경제적인 부담 때문입니다. 특히 ... 신혼집을 마련하려면...'"
            },
            {
              question: "청년들이 가정을 꾸리기 위해 전문가들이 제안한 해결책은 무엇입니까?",
              options: [
                "결혼식을 생략하도록 법을 만든다.",
                "청년 주거 지원과 안정적인 일자리 정책을 마련한다.",
                "모든 청년에게 의무적으로 적금을 들게 한다.",
                "결혼하는 연령을 법으로 제한한다."
              ],
              correctIndex: 1,
              explanation: "Câu cuối bài: '청년들이 안심하고 가정을 꾸리려면 주거 지원과 안정적인 일자리 정책이 시급하다고 지적합니다.'"
            }
          ]
        },

        writing: {
          title: "Viết luận: Kế hoạch trong tương lai của bạn (나의 미래 계획)",
          guide: "Hãy viết một đoạn văn ngắn khoảng 5-7 câu tiếng Hàn nói về mục tiêu trong 1-3 năm tới của bạn. Dùng các cấu trúc -(으)려면, 자리를 잡다, 돈을 모으다.",
          frame: [
            "저는 앞으로 ___년 안에 꼭 ___고 싶습니다.",
            "이 목표를 이루려면 먼저 ___아/어야 합니다.",
            "또한 혼자 자리를 잡으려면 ___도 필요하더라고요.",
            "그래서 이번 달부터는 ___부터 시작하려고 합니다."
          ],
          sampleAnswer: "저는 앞으로 2년 안에 원하는 회사에 취업해서 제 분야에서 자리를 잡고 싶습니다. 취업에 성공하려면 지금부터 전공 자격증을 따고 한국어 말하기 시험도 최고 등급을 받아야 합니다. 또한 독립해서 혼자 살려면 매달 생활비를 스스로 감당할 수 있어야 하더라고요. 그래서 이번 달부터는 아르바이트를 하며 저축하는 습관을 들이고, 시간 관리를 철저히 하려고 합니다."
        }
      },

      "11": {
        id: "11",
        course: "3b",
        titleKo: "언제든지 일할 수 있어요",
        titleVi: "Có thể làm việc bất cứ lúc nào",
        topic: "구직과 아르바이트 (Tìm việc & Việc làm thêm)",
        summary: "Học cách diễn đạt sự lựa chọn tự do -(이)든지, đánh giá mức độ đáng giá -(으)ㄹ 만하다 và cấu trúc tiến triển tỷ lệ thuận -(으)ㄹ 수록.",
        
        grammar: [
          {
            id: "g1",
            title: "-(이)든지",
            meaning: "Bất cứ... (khi nào, ai, cái gì, ở đâu)... cũng được",
            explanation: "Gắn sau từ nghi vấn (언제, 누구, 어디, 무엇, 어떻게) hoặc nối giữa các danh từ/động từ để diễn đạt sự lựa chọn tự do, không hạn chế hoặc điều kiện nào cũng thỏa mãn.",
            conjugation: [
              { type: "Đại từ nghi vấn", rule: "언제든지 (bất cứ khi nào), 어디든지 (bất cứ đâu), 누구든지 (bất cứ ai), 무엇이든지 / 뭐든지 (bất cứ thứ gì)" },
              { type: "Danh từ", rule: "Patchim + 이든지 / Không patchim + 든지", example: "커피든지 차든지 (cà phê hay trà đều được)" },
              { type: "Động từ / Tính từ", rule: "+ -든지", example: "가든지 말든지 (đi hay không tùy bạn)" }
            ],
            notes: "Tránh nhầm với '-던지' (chỉ hồi tưởng nguyên nhân trong quá khứ). '-든지' luôn mang ý nghĩa lựa chọn (선택).",
            examples: [
              { ko: "평일이든 주말이든 언제든지 연락 주셔도 됩니다.", vi: "Dù ngày thường hay cuối tuần, anh có thể liên hệ bất cứ lúc nào cũng được ạ." },
              { ko: "한국 문화에 관심이 있는 사람이면 누구든지 참여할 수 있어요.", vi: "Hễ là người quan tâm đến văn hóa Hàn Quốc thì bất cứ ai cũng có thể tham gia." },
              { ko: "먹고 싶은 음식이 있으면 뭐든지 편하게 말씀하세요.", vi: "Nếu có món gì muốn ăn thì bất cứ món nào cũng cứ thoải mái nói nhé." }
            ],
            quickQuiz: {
              question: "궁금한 점이 있으면 주저하지 말고 _____ 물어보세요.",
              questionVi: "Nếu có điều gì thắc mắc, đừng ngần ngại mà hãy hỏi bất cứ lúc nào.",
              options: ["언제든지", "언제던지", "언제라면", "언제처럼"],
              correctIndex: 0,
              explanation: "Mang ý nghĩa 'bất cứ khi nào' là '언제든지'."
            }
          },
          {
            id: "g2",
            title: "-(으)ㄹ 만하다",
            meaning: "Đáng để (xem, thử, đi)... / Khá là, chấp nhận được",
            explanation: "1. Thể hiện một hành động có giá trị hoặc đáng để thực hiện. 2. Thể hiện mức độ vừa phải, chấp nhận được dù chưa phải hoàn hảo.",
            conjugation: [
              { type: "Động từ không patchim hoặc có 'ㄹ'", rule: "+ -ㄹ 만하다", example: "가다 → 갈 만하다, 볼 만하다, 살 만하다" },
              { type: "Động từ có patchim", rule: "+ -을 만하다", example: "먹다 → 먹을 만하다, 읽다 → 읽을 만하다, 믿다 → 믿을 만하다" }
            ],
            notes: "Rất hay dùng khi giới thiệu phim ảnh, sách báo, nhà hàng, địa điểm du lịch.",
            examples: [
              { ko: "이 영화는 감동적이라서 주말에 꼭 한 번 볼 만해요.", vi: "Bộ phim này cảm động lắm, cuối tuần rất đáng xem một lần đấy." },
              { ko: "서울의 물가가 비싸긴 하지만 대중교통이 편리해서 살 만해요.", vi: "Vật giá ở Seoul đắt đỏ thật nhưng giao thông công cộng tiện lợi nên sống cũng ổn." },
              { ko: "민수 씨는 성실해서 중요한 일을 믿고 맡길 만한 사람이에요.", vi: "Minsoo rất chăm chỉ, là người đáng tin cậy để giao phó việc quan trọng." }
            ],
            quickQuiz: {
              question: "친구가 추천해 준 소설책을 읽었는데 정말 시간 내서 _____.",
              questionVi: "Tôi đã đọc cuốn tiểu thuyết bạn giới thiệu, thật sự rất đáng để dành thời gian đọc.",
              options: ["읽을 만하더라고요", "읽으려면 멀었어요", "읽든지 말든지", "읽을수록"],
              correctIndex: 0,
              explanation: "'Rất đáng để dành thời gian đọc' kết hợp với cảm nhận trải nghiệm: '읽을 만하더라고요'."
            }
          },
          {
            id: "g3",
            title: "-(으)ㄹ수록",
            meaning: "Càng... thì càng...",
            explanation: "Diễn tả mức độ hoặc trạng thái của vế sau thay đổi tỷ lệ thuận theo sự gia tăng của hành động/trạng thái ở vế trước.",
            conjugation: [
              { type: "Động từ / Tính từ không patchim hoặc 'ㄹ'", rule: "+ -ㄹ수록", example: "하다 → 할수록, 멀다 → 멀수록, 빠르다 → 빠를수록" },
              { type: "Động từ / Tính từ có patchim", rule: "+ -을수록", example: "먹다 → 먹을수록, 많다 → 많을수록, 읽다 → 읽을수록" }
            ],
            notes: "Có thể lặp lại động từ ở dạng '-(으)면 -(으)ㄹ수록' để tăng sức nhấn mạnh (ví dụ: 한국어는 공부하면 공부할수록 재미있어요).",
            examples: [
              { ko: "한국어는 배울수록 표현이 다양해서 더 흥미로워요.", vi: "Tiếng Hàn càng học thì biểu hiện càng đa dạng nên càng thấy thú vị." },
              { ko: "외국어는 어릴 때 시작할수록 발음을 더 자연스럽게 배울 수 있대요.", vi: "Ngoại ngữ thì nghe nói càng bắt đầu từ nhỏ càng học phát âm tự nhiên hơn." },
              { ko: "친구는 오래 사귈수록 서로를 더 깊이 이해하게 돼요.", vi: "Bạn bè càng chơi lâu thì càng thấu hiểu nhau sâu sắc hơn." }
            ],
            quickQuiz: {
              question: "일찍 출발(하다) _____ 교통 체증을 피할 수 있습니다.",
              questionVi: "Càng xuất phát sớm thì càng có thể tránh được tắc nghẽn giao thông.",
              options: ["할수록", "하든지", "할 만해서", "하려면"],
              correctIndex: 0,
              explanation: "'Càng xuất phát sớm càng tránh được kẹt xe': '출발할수록'."
            }
          }
        ],

        vocabulary: [
          {
            category: "Tìm việc & Ứng tuyển (구직 및 지원)",
            words: [
              {
                ko: "구인 광고",
                hanja: "求人廣告",
                en: "help-wanted ad / job recruitment notice",
                vi: "quảng cáo tuyển dụng",
                examples: [
                  { ko: "대학교 게시판에 붙은 아르바이트 구인 광고를 보고 연락드렸어요.", vi: "Tôi liên hệ sau khi thấy mẩu quảng cáo tuyển nhân viên làm thêm dán trên bảng thông báo đại học." },
                  { ko: "인터넷 구인 구직 사이트에 매일 새로운 구인 광고가 올라와요.", vi: "Trên trang web tuyển dụng việc làm trực tuyến mỗi ngày đều có các mẩu tin tuyển dụng mới được đăng tải." }
                ]
              },
              {
                ko: "지원 자격",
                hanja: "志願資格",
                en: "application qualifications / eligibility",
                vi: "tiêu chuẩn, tư cách ứng tuyển",
                examples: [
                  { ko: "이번 채용 공고의 지원 자격에는 학력이나 연령 제한이 전혀 없어요.", vi: "Tiêu chuẩn ứng tuyển của đợt tuyển dụng này hoàn toàn không giới hạn học vấn hay độ tuổi." },
                  { ko: "지원 자격을 꼼꼼하게 확인한 후에 서류를 접수하세요.", vi: "Hãy kiểm tra kỹ lưỡng các tiêu chuẩn ứng tuyển rồi hẵng nộp hồ sơ nhé." }
                ]
              },
              {
                ko: "이력서",
                hanja: "履歷書",
                en: "resume / curriculum vitae (CV)",
                vi: "sơ yếu lý lịch, CV",
                examples: [
                  { ko: "최근 6개월 이내에 찍은 증명사진을 붙인 이력서를 제출하세요.", vi: "Hãy nộp bản sơ yếu lý lịch có dán ảnh thẻ chụp trong vòng 6 tháng gần đây." },
                  { ko: "이력서에 자신의 학력과 관련 아르바이트 경력을 상세히 적었어요.", vi: "Tôi đã ghi chi tiết quá trình học tập và kinh nghiệm làm thêm liên quan vào bản CV." }
                ]
              },
              {
                ko: "자기소개서",
                hanja: "自己紹介書",
                en: "cover letter / self-introduction letter",
                vi: "bản tự giới thiệu bản thân",
                examples: [
                  { ko: "회사에 지원하게 된 솔직한 동기를 자기소개서에 잘 풀어썼어요.", vi: "Tôi đã giãi bày lý do chân thành khi ứng tuyển vào công ty trong bản tự giới thiệu." },
                  { ko: "자기소개서를 작성할 때는 자신의 강점을 구체적인 사례로 보여 줘야 해요.", vi: "Khi viết bài tự giới thiệu, cần phải chứng minh thế mạnh của mình bằng các ví dụ cụ thể." }
                ]
              },
              {
                ko: "면접을 보다",
                hanja: "面接",
                en: "to have a job interview",
                vi: "đi phỏng vấn",
                examples: [
                  { ko: "내일 오후에 카페 사장님과 직접 만나 1대1로 면접을 보기로 했어요.", vi: "Chiều mai tôi có hẹn gặp trực tiếp chủ quán cà phê để phỏng vấn một - một." },
                  { ko: "면접을 볼 때는 단정한 옷차림과 자신감 있는 목소리가 중요해요.", vi: "Khi đi phỏng vấn thì trang phục chỉnh tề và giọng nói tự tin là yếu tố rất quan trọng." }
                ]
              },
              {
                ko: "합격하다",
                hanja: "合格하다",
                en: "to pass / get accepted",
                vi: "trúng tuyển, đỗ",
                examples: [
                  { ko: "치열한 경쟁률을 뚫고 최종 면접에 당당히 합격했다는 소식을 들었어요.", vi: "Vượt qua tỷ lệ chọi gắt gao, tôi đã nhận được tin mình đường hoàng trúng tuyển vòng phỏng vấn cuối." },
                  { ko: "원하던 시험에 합격하기 위해 지난 1년 동안 밤낮없이 노력했어요.", vi: "Để thi đỗ vào kỳ thi mong ước, suốt một năm qua tôi đã nỗ lực ngày đêm không ngừng nghỉ." }
                ]
              }
            ]
          },
          {
            category: "Điều kiện làm việc & Thái độ (근무 조건 & 태도)",
            words: [
              {
                ko: "시급",
                hanja: "時給",
                en: "hourly wage",
                vi: "tiền lương theo giờ",
                examples: [
                  { ko: "올해부터 최저 시급이 올라서 아르바이트생들의 부담이 조금 줄었어요.", vi: "Từ năm nay mức lương tối thiểu theo giờ tăng lên nên gánh nặng của sinh viên làm thêm giảm đi đôi chút." },
                  { ko: "야간 근무를 하면 낮보다 시급을 1.5배 더 많이 받을 수 있어요.", vi: "Nếu làm ca đêm thì bạn sẽ nhận được mức lương theo giờ cao gấp 1,5 lần so với ban ngày." }
                ]
              },
              {
                ko: "근무 시간",
                hanja: "勤務時間",
                en: "working hours",
                vi: "thời gian làm việc",
                examples: [
                  { ko: "정규 근무 시간은 평일 오전 9시부터 오후 6시까지입니다.", vi: "Thời gian làm việc chính thức là từ 9 giờ sáng đến 6 giờ chiều các ngày trong tuần." },
                  { ko: "학업과 병행해야 해서 근무 시간을 유연하게 조정할 수 있는 곳을 찾아요.", vi: "Vì phải học song song nên tôi tìm nơi làm việc có thể linh hoạt điều chỉnh giờ giấc." }
                ]
              },
              {
                ko: "손님을 응대하다",
                hanja: "應待하다",
                en: "to serve / attend to customers",
                vi: "tiếp đón và phục vụ khách hàng",
                examples: [
                  { ko: "항상 밝은 미소와 정중한 태도로 매장을 찾아온 손님을 응대해야 해요.", vi: "Luôn phải nở nụ cười tươi tắn và giữ thái độ lịch thiệp khi tiếp đón khách tới cửa hàng." },
                  { ko: "다양한 유형의 손님을 응대하다 보면 대인 관계 능력이 자연스럽게 늘어요.", vi: "Phục vụ nhiều kiểu khách hàng khác nhau giúp kỹ năng giao tiếp ứng xử tiến bộ một cách tự nhiên." }
                ]
              },
              {
                ko: "경력을 쌓다",
                hanja: "經歷을 쌓다",
                en: "to build / gain work experience",
                vi: "tích lũy kinh nghiệm làm việc",
                examples: [
                  { ko: "대학 시절에 다양한 인턴십을 하며 실무 경력을 차근차근 쌓았어요.", vi: "Thời đại học tôi đã tham gia nhiều kỳ thực tập để từng bước tích lũy kinh nghiệm thực tế." },
                  { ko: "원하는 분야에서 전문적인 경력을 쌓아 멋진 전문가가 되고 싶어요.", vi: "Tôi muốn tích lũy kinh nghiệm chuyên sâu trong lĩnh vực mình yêu thích để trở thành một chuyên gia giỏi." }
                ]
              },
              {
                ko: "성실하다",
                hanja: "誠實하다",
                en: "to be diligent / sincere",
                vi: "chăm chỉ, thành thật, nghiêm túc",
                examples: [
                  { ko: "그 친구는 매사에 성실하고 시간 약속을 철저히 지키기로 유명해요.", vi: "Bạn ấy nổi tiếng là người làm việc gì cũng chăm chỉ, nghiêm túc và luôn đúng hẹn." },
                  { ko: "비록 능력은 조금 부족해도 성실한 태도를 가진 직원이 오래 인정받아요.", vi: "Dù năng lực ban đầu có chút non nớt nhưng nhân viên chăm chỉ, thật thà sẽ được quý mến lâu dài." }
                ]
              },
              {
                ko: "적응하다",
                hanja: "適應하다",
                en: "to adapt / adjust to",
                vi: "thích nghi, hòa nhập",
                examples: [
                  { ko: "동료들이 따뜻하게 도와준 덕분에 새로운 직장 분위기에 금방 적응했어요.", vi: "Nhờ sự giúp đỡ nhiệt tình của các đồng nghiệp, tôi đã nhanh chóng thích nghi với môi trường làm việc mới." },
                  { ko: "외국 생활 초기에는 음식과 기후에 적응하느라 다소 고생을 했어요.", vi: "Hồi đầu mới sang nước ngoài, tôi hơi vất vả trong việc thích nghi với đồ ăn và khí hậu." }
                ]
              }
            ]
          }
        ],

        dialogues: [
          {
            title: "대화 1 · Phỏng vấn xin làm thêm ở quán cà phê",
            audioText: "언제부터 일할 수 있어요? 다음 주 월요일부터 일할 수 있습니다. 주말에도 근무가 가능한가요? 네, 주말에는 언제든지 일할 수 있습니다. 손님을 응대한 경험이 있어요? 네, 작년에 베이커리 카페에서 6개월 동안 일한 경험이 있어서 포스 사용과 음료 서빙에 익숙합니다.",
            lines: [
              { speaker: "매니저", ko: "언제부터 일할 수 있어요?", vi: "Bạn có thể bắt đầu làm việc từ khi nào?" },
              { speaker: "지원자", ko: "다음 주 월요일부터 일할 수 있습니다.", vi: "Em có thể bắt đầu làm việc từ thứ Hai tuần sau ạ." },
              { speaker: "매니저", ko: "주말에도 근무가 가능한가요?", vi: "Cuối tuần em có thể đi làm được không?" },
              { speaker: "지원자", ko: "네, 주말에는 언제든지 일할 수 있습니다.", vi: "Dạ vâng, cuối tuần thì bất cứ lúc nào em cũng đi làm được ạ." },
              { speaker: "매니저", ko: "손님을 응대한 경험이 있어요?", vi: "Em đã có kinh nghiệm tiếp đón khách hàng bao giờ chưa?" },
              { speaker: "지원자", ko: "네, 작년에 베이커리 카페에서 6개월 동안 일한 경험이 있어서 포스 사용과 음료 서빙에 익숙합니다.", vi: "Dạ có, năm ngoái em từng làm việc 6 tháng ở tiệm cà phê bánh ngọt nên đã quen với việc dùng máy tính tiền POS và phục vụ đồ uống rồi ạ." }
            ],
            comprehension: [
              {
                question: "지원자는 주말 근무에 대해 어떻게 답했습니까?",
                options: [
                  "주말에는 절대 일할 수 없다고 했다",
                  "주말에는 언제든지 일할 수 있다고 했다",
                  "토요일 오전에만 일할 수 있다고 했다",
                  "시급을 더 주면 일하겠다고 했다"
                ],
                correctIndex: 1,
                explanation: "Ứng viên trả lời: '네, 주말에는 언제든지 일할 수 있습니다.'"
              }
            ]
          }
        ],

        speaking: {
          title: "Đóng vai phỏng vấn xin việc (모의 면접)",
          guide: "Thực hành trả lời phỏng vấn ứng tuyển làm việc bán thời gian. Sử dụng biểu hiện '언제든지' và '경험이 있어서'.",
          prompts: [
            "1. 자기소개를 간단히 해 보세요.",
            "2. 희망하는 근무 요일과 시간은 어떻게 됩니까?",
            "3. 자신의 장점이나 관련 경험은 무엇입니까?"
          ],
          sampleAnswer: "안녕하십니까? 카페 바리스타 직무에 지원한 응시자입니다. 저는 평일 오후나 주말에는 언제든지 성실하게 근무할 수 있습니다. 작년에 다른 카페에서 일하며 손님 응대와 커피 제조 경험을 쌓았기 때문에 빠르게 적응할 자신이 있습니다. 믿고 맡겨 주시면 최선을 다하겠습니다."
        },

        reading: {
          title: "Đọc tin tuyển dụng nhân viên quán cà phê",
          passage: "【채용 공고】 신촌역 대학가 유명 디저트 카페에서 성실하고 밝은 주말 아르바이트 직원을 모집합니다.\n\n■ 담당 업무: 주문 접수, 음료 제조 보조, 매장 정리\n■ 지원 자격: 연령 무관, 초보자도 지원 가능 (동종 업계 경력자 우대)\n■ 근무 일시: 매주 토·일요일 오후 1시 ~ 6시 (시간 협의 가능)\n■ 급여: 시급 10,000원 (주휴수당 별도 지급)\n■ 접수 방법: 5월 20일까지 간단한 이력서와 자기소개서를 이메일로 보내 주시면 서류 확인 후 개별 연락드리겠습니다.",
          questions: [
            {
              question: "이 구인 광고의 내용과 일치하지 않는 것은 무엇입니까?",
              options: [
                "카페에서 일해 본 경험이 없어도 지원할 수 있다.",
                "근무 요일은 매주 토요일과 일요일이다.",
                "이력서는 매장에 직접 방문하여 제출해야 한다.",
                "시급은 만 원이며 주휴수당을 별도로 준다."
              ],
              correctIndex: 2,
              explanation: "Trong thông báo ghi: '이메일로 보내 주시면' (gửi qua email), không bắt buộc nộp trực tiếp tại quán."
            }
          ]
        },

        writing: {
          title: "Viết email ứng tuyển xin việc làm thêm",
          guide: "Viết email khoảng 4-5 câu ứng tuyển theo tin tuyển dụng trên.",
          frame: [
            "안녕하세요. 이번 주말 아르바이트 공고를 보고 지원하는 ___입니다.",
            "저는 ___부터 근무가 가능하며, 주말에는 ___든지 일할 수 있습니다.",
            "이전에 ___에서 일한 경험이 있어서 ___에 자신 있습니다.",
            "제 연락처는 ___입니다. 검토 부탁드립니다."
          ],
          sampleAnswer: "안녕하세요. 주말 카페 아르바이트 공고를 보고 지원하는 이민수입니다. 저는 다음 주부터 근무가 가능하며, 주말에는 언제든지 성실하게 일할 수 있습니다. 이전에 베이커리에서 6개월 동안 일한 경험이 있어서 손님 응대와 매장 관리에 자신 있습니다. 제 연락처는 010-1234-5678입니다. 이력서를 첨부하오니 긍정적인 검토 부탁드립니다. 감사합니다."
        }
      },

      "15": {
        "id": "15",
        "course": "3b",
        "titleKo": "전기를 아껴 쓰지 않으면 안 돼요",
        "titleVi": "Nếu không tiết kiệm điện là không được đâu",
        "topic": "주거 생활 & 절약 습관 (Đời sống cư trú & Thói quen tiết kiệm)",
        "summary": "Học cách nói về các sự cố sinh hoạt trong nhà (cúp điện, rò nước, nghẹt bồn cầu), các quy tắc thuê nhà, thanh toán tiền phòng và chi phí sinh hoạt. Nắm vững ngữ pháp khiến/cho phép (-게 하다), dự đoán chủ quan (-을걸요), điều kiện bắt buộc (-지 않으면 안 되다) và tiện đường làm gì (-는 길에).",
        "grammar": [
          {
            "title": "-게 하다",
            "meaning": "Làm cho / bắt / cho phép ai đó làm gì (Sai khiến, tác động)",
            "structure": "Động từ / Tính từ + -게 하다 (Kính ngữ: -게 하시다, -게 해 드리다)",
            "usage": "Dùng khi chủ ngữ yêu cầu, chỉ thị, bắt buộc hoặc cho phép, tạo điều kiện cho người khác thực hiện một hành động nào đó. Ngoài ra còn dùng khi nói về việc làm thay đổi trạng thái hoặc cảm xúc của đối tượng (làm cho vui, làm cho buồn, làm cho bất tiện).",
            "examples": [
              {
                "ko": "어머니는 동생에게 집을 청소하게 하셨어요.",
                "vi": "Mẹ bắt em dọn dẹp nhà cửa."
              },
              {
                "ko": "오늘 사장님은 민수를 잔업하게 하셨어요.",
                "vi": "Hôm nay giám đốc bắt Minsu làm tăng ca."
              },
              {
                "ko": "겨울철에 가족들에게 내복을 입게 하면 난방비를 아낄 수 있습니다.",
                "vi": "Vào mùa đông, nếu cho người nhà mặc đồ giữ nhiệt thì có thể tiết kiệm tiền sưởi."
              },
              {
                "ko": "불편하게 해 드려서 정말 죄송합니다.",
                "vi": "Thành thật xin lỗi vì đã làm phiền / gây bất tiện cho bác."
              },
              {
                "ko": "아이들을 밖에서 마음껏 뛰어놀게 했어요.",
                "vi": "Tôi để cho bọn trẻ được thỏa thích chạy nhảy ngoài sân."
              }
            ]
          },
          {
            "title": "A/V-(으)ㄹ걸요",
            "meaning": "Chắc là... / Có lẽ là... (Phỏng đoán điều người nghe chưa biết)",
            "structure": "Hiện tại: A/V + -(으)ㄹ걸요 | Quá khứ: A/V + -았/었을걸요 | Danh từ: N + 일걸요",
            "usage": "Dùng trong văn nói thân mật để bày tỏ suy đoán, phỏng đoán của người nói về một sự việc mà người nghe có thể chưa biết hoặc nghĩ khác. Ngụ ý: 'Theo tôi nghĩ thì chắc là như vậy đấy'.",
            "examples": [
              {
                "ko": "이 신발은 커서 못 신을걸요.",
                "vi": "Đôi giày này to lắm nên chắc bạn không thể mang vừa đâu."
              },
              {
                "ko": "책을 늦게 반납하면 연체료를 내야 할걸요.",
                "vi": "Nếu bạn trả sách trễ thì chắc là phải nộp phí phạt trễ hạn đấy."
              },
              {
                "ko": "밀린 요금을 빨리 내세요. 아마 연체료가 꽤 될걸요.",
                "vi": "Mau thanh toán tiền nợ đi. Có lẽ tiền phạt quá hạn cũng khá nhiều đấy."
              },
              {
                "ko": "인터넷에 광고 글을 올려놓으면 빨리 사람을 구할 수 있을걸요.",
                "vi": "Nếu đăng bài quảng cáo trên mạng thì chắc sẽ nhanh tìm được người ở thay thôi."
              },
              {
                "ko": "지금 출발하면 길이 막혀서 제시간에 도착하기 어려울걸요.",
                "vi": "Nếu khởi hành bây giờ thì đường tắc nên chắc khó đến đúng giờ đấy."
              }
            ]
          },
          {
            "title": "V-지 않으면 안 되다",
            "meaning": "Nếu không... thì không được / Bắt buộc phải... (Phủ định kép để nhấn mạnh)",
            "structure": "Động từ + -지 않으면 안 되다 (Kính ngữ: 안 됩니다 / 안 돼요)",
            "usage": "Sử dụng cấu trúc phủ định kép (-지 않다 kết hợp với 안 되다) để nhấn mạnh sự cần thiết tuyệt đối, nghĩa vụ bắt buộc phải làm việc gì. Tương đương với '-아야/어야 하다' nhưng mang sắc thái khẳng định mạnh mẽ và quyết liệt hơn.",
            "examples": [
              {
                "ko": "내일 중요한 일이 있어서 이 양복을 입지 않으면 안 돼요.",
                "vi": "Ngày mai tôi có việc quan trọng nên bắt buộc phải mặc bộ vest này."
              },
              {
                "ko": "관리비를 줄이지 않으면 안 됩니다.",
                "vi": "Chúng ta bắt buộc phải cắt giảm chi phí sinh hoạt."
              },
              {
                "ko": "대신 들어올 사람을 구해 놓고 나가지 않으면 안 돼요.",
                "vi": "Bạn bắt buộc phải tìm người vào ở thay rồi mới được chuyển đi."
              },
              {
                "ko": "전기를 아껴 쓰지 않으면 안 돼요.",
                "vi": "Bắt buộc phải tiết kiệm điện, nếu không là không được đâu."
              },
              {
                "ko": "도서관 책은 다음 주 월요일까지 반납하지 않으면 안 돼요.",
                "vi": "Sách thư viện bắt buộc phải trả trước thứ Hai tuần sau, nếu không là không được."
              }
            ]
          },
          {
            "title": "V-는 길에",
            "meaning": "Tiện đường... / Trên đường đi/về làm gì đó thì...",
            "structure": "Động từ di chuyển (가다, 오다, 출근하다, 퇴근하다, 외출하다, 들르다) + -는 길에",
            "usage": "Diễn tả một hành động xảy ra nhân tiện, tiện thể trong quá trình di chuyển từ điểm A đến điểm B. Thường kết hợp với '장(을) 보다' (tiện mua đồ), '들르다' (tiện ghé vào đâu đó). Khác với -는 동안에 (chỉ đơn thuần nói về khoảng thời gian).",
            "examples": [
              {
                "ko": "운동하고 오는 길에 장 좀 봐 왔어요.",
                "vi": "Trên đường đi tập thể dục về, em tiện mua ít đồ ăn."
              },
              {
                "ko": "회사에 가는 길에 회사 근처 음식점에 들러서 아침을 먹어요.",
                "vi": "Trên đường đến công ty tôi tiện ghé vào quán ăn gần đó ăn sáng."
              },
              {
                "ko": "퇴근하는 길에 마트에 들러서 세일하는 식품을 사면 식비를 절약할 수 있습니다.",
                "vi": "Trên đường tan làm về ghé siêu thị mua thực phẩm giảm giá thì có thể tiết kiệm chi phí ăn uống."
              },
              {
                "ko": "8시쯤 운동 갔다 오는 길에 들를게요.",
                "vi": "Khoảng 8 giờ trên đường đi tập về tôi sẽ ghé qua lấy đồ."
              },
              {
                "ko": "우체국에 가는 길에 편지 좀 부쳐 줄래요?",
                "vi": "Tiện đường đến bưu điện bạn gửi giúp tôi lá thư này được không?"
              }
            ]
          }
        ],
        "vocabulary": [
          {
            "category": "Sự cố & Đời sống cư trú (주거 생활 & 주택 문제)",
            "words": [
              {
                "ko": "수돗물이 안 나오다",
                "hanja": "水道-",
                "en": "tap water is cut off",
                "vi": "cúp nước, không có nước máy",
                "examples": [
                  {
                    "ko": "아침에 갑자기 수돗물이 안 나와서 샤워를 못 했어요.",
                    "vi": "Sáng tự nhiên bị cúp nước nên tôi không tắm được."
                  },
                  {
                    "ko": "공사 때문에 하루 종일 수돗물이 안 나온대요.",
                    "vi": "Nghe bảo do công trường thi công nên cả ngày không có nước máy."
                  }
                ]
              },
              {
                "ko": "전기가 나가다",
                "hanja": "電氣-",
                "en": "power goes out / blackout",
                "vi": "cúp điện, mất điện (đồng nghĩa: 정전되다)",
                "examples": [
                  {
                    "ko": "어제 밤에 전기가 나가서 아무것도 못 했어요.",
                    "vi": "Tối qua bị cúp điện nên tôi không làm được gì cả."
                  },
                  {
                    "ko": "태풍 때문에 정전돼서 엘리베이터가 멈췄어요.",
                    "vi": "Do bão lớn nên mất điện, thang máy bị dừng lại."
                  }
                ]
              },
              {
                "ko": "변기가 막히다",
                "hanja": "便器-",
                "en": "toilet is clogged",
                "vi": "bồn cầu bị nghẹt, tắc bồn cầu",
                "examples": [
                  {
                    "ko": "휴지를 너무 많이 넣어서 변기가 막혔어요.",
                    "vi": "Cho quá nhiều giấy vệ sinh nên bồn cầu bị nghẹt."
                  },
                  {
                    "ko": "변기가 막혀서 관리실에 연락했어요.",
                    "vi": "Bồn cầu bị nghẹt nên tôi đã gọi báo cho ban quản lý."
                  }
                ]
              },
              {
                "ko": "물이 새다",
                "hanja": "",
                "en": "water leaks",
                "vi": "rò rỉ nước, rỉ nước",
                "examples": [
                  {
                    "ko": "천장에서 물이 새고 있어요.",
                    "vi": "Nước đang rò rỉ từ trần nhà xuống."
                  },
                  {
                    "ko": "싱크대 밑에서 물이 새는 것 같아요.",
                    "vi": "Hình như nước đang rò rỉ ở dưới bồn rửa bát."
                  }
                ]
              },
              {
                "ko": "소음이 심하다",
                "hanja": "騷音-",
                "en": "noise is severe",
                "vi": "tiếng ồn nghiêm trọng, quá ồn ào",
                "examples": [
                  {
                    "ko": "옆집에서 나는 소음이 너무 심해요.",
                    "vi": "Tiếng ồn từ nhà bên cạnh quá nghiêm trọng."
                  },
                  {
                    "ko": "공사 소음이 심해서 잠을 못 자요.",
                    "vi": "Tiếng ồn thi công công trình lớn quá nên tôi không ngủ được."
                  }
                ]
              },
              {
                "ko": "난방이 안 되다",
                "hanja": "暖房-",
                "en": "heating is not working",
                "vi": "hệ thống sưởi hỏng, không có sưởi ấm",
                "examples": [
                  {
                    "ko": "겨울인데 난방이 안 돼서 너무 추워요.",
                    "vi": "Đang giữa mùa đông mà hệ thống sưởi không hoạt động nên lạnh cóng."
                  },
                  {
                    "ko": "보일러가 고장 나서 난방이 안 된대요.",
                    "vi": "Nghe bảo do nồi hơi bị hỏng nên hệ thống sưởi không chạy."
                  }
                ]
              },
              {
                "ko": "이상한 냄새가 나다",
                "hanja": "",
                "en": "strange smell comes out",
                "vi": "có mùi lạ bốc ra",
                "examples": [
                  {
                    "ko": "방에서 이상한 냄새가 나요.",
                    "vi": "Trong phòng bốc ra mùi rất lạ."
                  },
                  {
                    "ko": "냉장고에서 이상한 냄새가 나서 청소했어요.",
                    "vi": "Tủ lạnh có mùi lạ bốc ra nên tôi đã dọn dẹp sạch sẽ."
                  }
                ]
              },
              {
                "ko": "물이 안 내려가다",
                "hanja": "",
                "en": "water does not drain",
                "vi": "nước không thoát, nước không rút",
                "examples": [
                  {
                    "ko": "세면대 물이 안 내려가요.",
                    "vi": "Nước ở bồn rửa mặt không thoát được."
                  },
                  {
                    "ko": "샤워실 물이 잘 안 내려가서 불편해요.",
                    "vi": "Nước phòng tắm thoát kém nên rất bất tiện."
                  }
                ]
              },
              {
                "ko": "하수구가 막히다",
                "hanja": "下水口-",
                "en": "drain is blocked",
                "vi": "cống / ống thoát nước bị nghẹt",
                "examples": [
                  {
                    "ko": "화장실 하수구가 막혀서 물이 고여 있어요.",
                    "vi": "Cống thoát nước nhà vệ sinh bị tắc nên nước ứ đọng lại."
                  },
                  {
                    "ko": "머리카락 때문에 하수구가 막히지 않게 조심하세요.",
                    "vi": "Hãy cẩn thận đừng để tóc làm tắc cống thoát nước."
                  }
                ]
              },
              {
                "ko": "수리 기사를 부르다",
                "hanja": "修理技士-",
                "en": "call a repair technician",
                "vi": "gọi thợ sửa chữa",
                "examples": [
                  {
                    "ko": "천장에서 물이 떨어져서 수리 기사를 불렀어요.",
                    "vi": "Nước trên trần nhà nhỏ giọt xuống nên tôi đã gọi thợ sửa chữa."
                  },
                  {
                    "ko": "수리 기사에게 문제를 확인해 달라고 부탁했습니다.",
                    "vi": "Tôi đã nhờ thợ sửa chữa kiểm tra xem vấn đề là gì."
                  }
                ]
              }
            ]
          },
          {
            "category": "Hợp đồng nhà & Chi phí sinh hoạt (부동산 계약 & 공과금)",
            "words": [
              {
                "ko": "계약서",
                "hanja": "契約書",
                "en": "contract document",
                "vi": "bản hợp đồng (thuê nhà, lao động)",
                "examples": [
                  {
                    "ko": "계약서를 꼼꼼히 읽어 보세요.",
                    "vi": "Hãy đọc thật kỹ từng điều khoản trong bản hợp đồng."
                  },
                  {
                    "ko": "저는 교수님과 계약서에 서명했습니다.",
                    "vi": "Tôi đã ký tên vào bản hợp đồng với giáo sư."
                  }
                ]
              },
              {
                "ko": "계약 기간",
                "hanja": "契約期間",
                "en": "contract period",
                "vi": "thời hạn hợp đồng",
                "examples": [
                  {
                    "ko": "계약 기간은 1년입니다.",
                    "vi": "Thời hạn hợp đồng thuê nhà là 1 năm."
                  },
                  {
                    "ko": "계약 기간이 끝나면 갱신해야 해요.",
                    "vi": "Khi hết thời hạn hợp đồng thì phải gia hạn tiếp."
                  }
                ]
              },
              {
                "ko": "계약하다",
                "hanja": "契約-",
                "en": "to sign a contract",
                "vi": "ký hợp đồng, làm hợp đồng",
                "examples": [
                  {
                    "ko": "오늘 마음에 드는 새 집을 계약했어요.",
                    "vi": "Hôm nay tôi đã ký hợp đồng căn nhà mới vừa ý."
                  },
                  {
                    "ko": "회사와 2년 동안 일하기로 계약했습니다.",
                    "vi": "Tôi đã ký hợp đồng làm việc 2 năm với công ty."
                  }
                ]
              },
              {
                "ko": "보증금",
                "hanja": "保證金",
                "en": "security deposit",
                "vi": "tiền đặt cọc (thuê nhà)",
                "examples": [
                  {
                    "ko": "보증금이 너무 비싸서 다른 원룸을 찾고 있어요.",
                    "vi": "Tiền đặt cọc quá đắt nên tôi đang tìm phòng trọ khép kín khác."
                  },
                  {
                    "ko": "계약할 때 보증금을 먼저 내야 합니다.",
                    "vi": "Khi ký hợp đồng phải nộp tiền đặt cọc trước."
                  }
                ]
              },
              {
                "ko": "월세",
                "hanja": "月貰",
                "en": "monthly rent",
                "vi": "tiền thuê nhà trả theo tháng (đặt cọc ít)",
                "examples": [
                  {
                    "ko": "매달 25일에 집주인에게 월세를 보내요.",
                    "vi": "Mỗi tháng vào ngày 25 tôi chuyển tiền thuê nhà cho chủ nhà."
                  },
                  {
                    "ko": "월세를 늦게 내면 연체료가 붙어요.",
                    "vi": "Nếu trả tiền nhà trễ hạn thì sẽ bị phạt thêm phí trễ."
                  }
                ]
              },
              {
                "ko": "전세",
                "hanja": "傳貰",
                "en": "Jeonse (lump-sum deposit lease)",
                "vi": "tiền thuê nhà trả cọc 1 lần (2-3 năm, không trả tiền tháng)",
                "examples": [
                  {
                    "ko": "한국에는 매달 방세를 내지 않는 전세 제도가 있어요.",
                    "vi": "Ở Hàn Quốc có chế độ thuê nhà jeonse đặt cọc lớn không phải trả tiền phòng hàng tháng."
                  },
                  {
                    "ko": "전세 보증금은 계약이 끝나면 전액 돌려받아요.",
                    "vi": "Tiền cọc jeonse sẽ được hoàn trả toàn bộ khi kết thúc hợp đồng."
                  }
                ]
              },
              {
                "ko": "공과금",
                "hanja": "公課金",
                "en": "utility bills",
                "vi": "chi phí điện nước, ga sinh hoạt",
                "examples": [
                  {
                    "ko": "공과금이 관리비에 포함되어 있나요?",
                    "vi": "Tiền điện nước ga đã bao gồm trong phí quản lý chưa ạ?"
                  },
                  {
                    "ko": "매달 공과금을 따로 내야 해요.",
                    "vi": "Mỗi tháng phải đóng riêng các khoản tiền điện nước."
                  }
                ]
              },
              {
                "ko": "연체료",
                "hanja": "延滯料",
                "en": "late fee / overdue charge",
                "vi": "tiền phạt trễ hạn, phí chậm trả",
                "examples": [
                  {
                    "ko": "연체료를 내야 할 수도 있어요.",
                    "vi": "Có thể bạn sẽ phải trả thêm phí phạt trễ hạn đấy."
                  },
                  {
                    "ko": "요금을 기한 내에 내지 않으면 연체료가 붙어요.",
                    "vi": "Nếu không thanh toán đúng hạn thì sẽ bị tính phí phạt chậm."
                  }
                ]
              },
              {
                "ko": "포함되다",
                "hanja": "包含-",
                "en": "to be included",
                "vi": "được bao gồm",
                "examples": [
                  {
                    "ko": "인터넷 요금이 관리비에 포함되어 있어요.",
                    "vi": "Cước internet đã được bao gồm trong phí quản lý."
                  },
                  {
                    "ko": "방값에 모든 공과금이 포함돼서 편리해요.",
                    "vi": "Tiền phòng đã bao gồm tất cả các khoản điện nước nên rất tiện lợi."
                  }
                ]
              },
              {
                "ko": "납부하다",
                "hanja": "納付-",
                "en": "to pay / make payment",
                "vi": "nộp, thanh toán (đồng nghĩa: 내다; trả lại: 반납하다)",
                "examples": [
                  {
                    "ko": "은행에 가서 세금을 납부했습니다.",
                    "vi": "Tôi đã ra ngân hàng để nộp thuế."
                  },
                  {
                    "ko": "마감일까지 공과금을 꼭 납부하세요.",
                    "vi": "Hãy nhớ nộp các khoản phí sinh hoạt trước ngày hết hạn."
                  }
                ]
              },
              {
                "ko": "밀리다",
                "hanja": "",
                "en": "to be backed up / in arrears",
                "vi": "bị dồn ứ (nước, xe cộ), bị nợ đọng (tiền nộp)",
                "examples": [
                  {
                    "ko": "전기 요금이 세 달이나 밀렸네요.",
                    "vi": "Tiền điện đã bị chậm dồn lại tới tận 3 tháng rồi đấy."
                  },
                  {
                    "ko": "출퇴근 시간에는 도로에 차가 심하게 밀려요.",
                    "vi": "Vào giờ cao điểm thì xe cộ trên đường bị dồn ứ kẹt cứng."
                  }
                ]
              }
            ]
          },
          {
            "category": "Thu chi tài chính & Thói quen tiết kiệm (수입, 지출 & 절약)",
            "words": [
              {
                "ko": "지출",
                "hanja": "支出",
                "en": "expense / expenditure",
                "vi": "chi tiêu, khoản tiền chi ra",
                "examples": [
                  {
                    "ko": "이번 달은 외식을 많이 해서 지출이 늘었어요.",
                    "vi": "Tháng này ăn ngoài nhiều nên khoản chi tiêu đã tăng lên."
                  },
                  {
                    "ko": "불필요한 지출을 줄이도록 노력해야 해요.",
                    "vi": "Phải nỗ lực cắt giảm các khoản chi tiêu không cần thiết."
                  }
                ]
              },
              {
                "ko": "수입",
                "hanja": "收入",
                "en": "income / earnings",
                "vi": "thu nhập (đồng nghĩa: 소득)",
                "examples": [
                  {
                    "ko": "수입보다 지출이 많으면 빚이 생겨요.",
                    "vi": "Nếu chi tiêu nhiều hơn thu nhập thì sẽ phát sinh nợ nần."
                  },
                  {
                    "ko": "아르바이트를 시작해서 매달 일정한 수입이 생겼어요.",
                    "vi": "Đi làm thêm nên mỗi tháng tôi đã có được khoản thu nhập đều đặn."
                  }
                ]
              },
              {
                "ko": "늘다",
                "hanja": "",
                "en": "to increase / improve",
                "vi": "tăng lên, phát triển (số lượng, kỹ năng; không dùng trực tiếp cho tiền lương)",
                "examples": [
                  {
                    "ko": "한국에 온 지 1년 만에 한국어 실력이 많이 늘었어요.",
                    "vi": "Chỉ sau 1 năm sang Hàn Quốc, kỹ năng tiếng Hàn của tôi đã tiến bộ rất nhiều."
                  },
                  {
                    "ko": "물가가 올라서 매달 생활비 지출이 늘었어요.",
                    "vi": "Vật giá leo thang nên chi tiêu sinh hoạt hằng tháng tăng lên."
                  }
                ]
              },
              {
                "ko": "줄다",
                "hanja": "",
                "en": "to decrease / shrink",
                "vi": "giảm đi, rút bớt (số lượng, kích cỡ, chi tiêu)",
                "examples": [
                  {
                    "ko": "외식을 줄이고 집에서 요리하니 식비가 많이 줄었어요.",
                    "vi": "Bớt ăn ngoài và tự nấu ăn ở nhà nên chi phí ăn uống đã giảm đáng kể."
                  },
                  {
                    "ko": "운동을 꾸준히 해서 몸무게가 3킬로그램 줄었어요.",
                    "vi": "Chăm chỉ tập thể dục nên cân nặng đã giảm được 3 kg."
                  }
                ]
              },
              {
                "ko": "낭비하다",
                "hanja": "浪費-",
                "en": "to waste / squander",
                "vi": "lãng phí (tiền bạc, thời gian, điện nước)",
                "examples": [
                  {
                    "ko": "안 쓰는 불을 켜 두는 것은 전기 낭비예요.",
                    "vi": "Bật đèn ở phòng không dùng là lãng phí điện."
                  },
                  {
                    "ko": "젊은 시절에 시간을 낭비하면 나중에 후회해요.",
                    "vi": "Lãng phí thời gian khi còn trẻ thì sau này sẽ hối hận."
                  }
                ]
              },
              {
                "ko": "아끼다",
                "hanja": "",
                "en": "to save / cherish / use sparingly",
                "vi": "tiết kiệm, quý trọng, dùng dè sẻn (đồng nghĩa: 절약하다)",
                "examples": [
                  {
                    "ko": "전기를 아껴 쓰지 않으면 안 돼요.",
                    "vi": "Bắt buộc phải tiết kiệm điện, nếu không là không được đâu."
                  },
                  {
                    "ko": "부모님께서 사 주신 아끼는 옷이라서 조심해서 입어요.",
                    "vi": "Đây là bộ quần áo tôi rất quý do bố mẹ mua cho nên tôi mặc rất giữ gìn."
                  }
                ]
              },
              {
                "ko": "저축하다",
                "hanja": "貯蓄-",
                "en": "to save money / deposit in bank",
                "vi": "tiết kiệm tiền, gửi tiền tiết kiệm",
                "examples": [
                  {
                    "ko": "월급을 받으면 절반을 은행에 저축해요.",
                    "vi": "Khi nhận lương tôi trích một nửa gửi tiết kiệm vào ngân hàng."
                  },
                  {
                    "ko": "미래를 위해 꾸준히 돈을 저축하고 있습니다.",
                    "vi": "Tôi đang đều đặn tiết kiệm tiền để chuẩn bị cho tương lai."
                  }
                ]
              },
              {
                "ko": "가계부",
                "hanja": "家計簿",
                "en": "household ledger / budget book",
                "vi": "sổ chi tiêu gia đình",
                "examples": [
                  {
                    "ko": "매일 영수증을 모으고 가계부를 씁니다.",
                    "vi": "Mỗi ngày tôi gom hóa đơn và ghi chép vào sổ chi tiêu."
                  },
                  {
                    "ko": "가계부를 쓰면 어디에 돈을 썼는지 한눈에 알 수 있어요.",
                    "vi": "Ghi chép sổ chi tiêu giúp nhìn vào là biết ngay mình đã tiêu tiền vào đâu."
                  }
                ]
              },
              {
                "ko": "티끌 모아 태산",
                "hanja": "- 泰山",
                "en": "many a little makes a mickle",
                "vi": "tích tiểu thành đại (gom từng hạt bụi thành núi Thái Sơn)",
                "examples": [
                  {
                    "ko": "티끌 모아 태산이라는 말처럼 작은 돈부터 아껴야 해요.",
                    "vi": "Đúng như câu 'tích tiểu thành đại', phải bắt đầu tiết kiệm từ những khoản tiền nhỏ nhất."
                  },
                  {
                    "ko": "매일 조금씩 저축하다 보면 티끌 모아 태산이 됩니다.",
                    "vi": "Mỗi ngày tiết kiệm một chút thì tích tiểu cũng sẽ thành đại."
                  }
                ]
              }
            ]
          },
          {
            "category": "Từ vựng mở rộng & Ghi chú bài học (Hội thoại & Reading)",
            "words": [
              {
                "ko": "방을 빼다",
                "hanja": "",
                "en": "to vacate a room / move out",
                "vi": "trả phòng, dọn phòng rời đi",
                "examples": [
                  {
                    "ko": "이번 달까지만 살고 방을 빼려고 해요.",
                    "vi": "Tôi định chỉ ở đến hết tháng này rồi trả phòng chuyển đi."
                  },
                  {
                    "ko": "계약 기간 전에 방을 빼면 보증금을 받기 어려워요.",
                    "vi": "Nếu trả phòng trước thời hạn hợp đồng thì khó lấy lại tiền cọc."
                  }
                ]
              },
              {
                "ko": "고지서",
                "hanja": "告知書",
                "en": "bill / payment notice",
                "vi": "giấy báo đóng tiền, hóa đơn thanh toán",
                "examples": [
                  {
                    "ko": "우편함에서 관리비 고지서를 가져왔어요.",
                    "vi": "Tôi đã lấy giấy báo phí quản lý từ hòm thư về."
                  },
                  {
                    "ko": "고지서를 확인하고 마감일 전에 납부하세요.",
                    "vi": "Hãy kiểm tra hóa đơn và thanh toán trước ngày hết hạn."
                  }
                ]
              },
              {
                "ko": "관리비",
                "hanja": "管理費",
                "en": "maintenance / management fee",
                "vi": "phí quản lý tòa nhà, chi phí chung cư",
                "examples": [
                  {
                    "ko": "이번 달 관리비가 생각보다 많이 나왔어요.",
                    "vi": "Phí quản lý tháng này nhiều hơn so với tôi nghĩ."
                  },
                  {
                    "ko": "엘리베이터 유지비와 청소비가 관리비에 포함돼요.",
                    "vi": "Phí bảo dưỡng thang máy và dọn dẹp được tính vào phí quản lý."
                  }
                ]
              },
              {
                "ko": "자동이체",
                "hanja": "自動移替",
                "en": "automatic transfer",
                "vi": "trích nợ tự động, thanh toán tự động qua ngân hàng",
                "examples": [
                  {
                    "ko": "공과금을 매달 자동이체로 신청해 놓았어요.",
                    "vi": "Tôi đã đăng ký trích nợ tự động tiền điện nước hàng tháng qua tài khoản."
                  },
                  {
                    "ko": "자동이체를 해 두면 연체료를 낼 걱정이 없어요.",
                    "vi": "Cài đặt trích nợ tự động thì không lo bị nộp phí phạt trễ hạn."
                  }
                ]
              },
              {
                "ko": "플러그",
                "hanja": "",
                "en": "electrical plug",
                "vi": "phích cắm điện",
                "examples": [
                  {
                    "ko": "사용하지 않는 전기 플러그를 뽑아 두세요.",
                    "vi": "Hãy rút phích cắm của các thiết bị điện không sử dụng."
                  },
                  {
                    "ko": "외출할 때 플러그를 뽑으면 전기를 절약할 수 있어요.",
                    "vi": "Khi ra ngoài nếu rút phích cắm thì có thể tiết kiệm điện."
                  }
                ]
              },
              {
                "ko": "내복",
                "hanja": "內服",
                "en": "thermal underwear",
                "vi": "quần áo lót giữ nhiệt mùa đông",
                "examples": [
                  {
                    "ko": "겨울철에 내복을 입으면 난방비를 크게 아낄 수 있습니다.",
                    "vi": "Vào mùa đông nếu mặc đồ giữ nhiệt thì có thể tiết kiệm đáng kể tiền sưởi."
                  },
                  {
                    "ko": "날씨가 쌀쌀해져서 따뜻한 내복을 샀어요.",
                    "vi": "Thời tiết se lạnh nên tôi đã mua bộ đồ giữ nhiệt ấm áp."
                  }
                ]
              },
              {
                "ko": "알뜰하게",
                "hanja": "",
                "en": "economically / thriftily",
                "vi": "một cách tiết kiệm, đảm đang, biết tính toán",
                "examples": [
                  {
                    "ko": "알뜰하게 장을 봐서 맛있는 저녁을 만들었어요.",
                    "vi": "Tôi đã đi chợ rất khéo léo tiết kiệm và nấu một bữa tối ngon lành."
                  },
                  {
                    "ko": "세일 기간을 이용해 알뜰하게 쇼핑합니다.",
                    "vi": "Tận dụng đợt giảm giá để mua sắm một cách thông minh tiết kiệm."
                  }
                ]
              },
              {
                "ko": "실천하다",
                "hanja": "實踐-",
                "en": "to practice / put into action",
                "vi": "thực hành, áp dụng vào thực tế",
                "examples": [
                  {
                    "ko": "목표를 세우는 것보다 실천하는 것이 더 중요해요.",
                    "vi": "Bắt tay vào thực hiện quan trọng hơn là chỉ lập mục tiêu."
                  },
                  {
                    "ko": "작은 절약 습관부터 하나씩 실천합시다.",
                    "vi": "Hãy thực hành từng thói quen tiết kiệm nhỏ nhất."
                  }
                ]
              },
              {
                "ko": "소매",
                "hanja": "",
                "en": "sleeve",
                "vi": "tay áo",
                "examples": [
                  {
                    "ko": "양복 소매에 이상한 얼룩이 묻었어요.",
                    "vi": "Ở tay áo vest có dính vết bẩn lạ."
                  },
                  {
                    "ko": "더워서 셔츠 소매를 걷어 올렸어요.",
                    "vi": "Trời nóng nên tôi xắn tay áo sơ mi lên."
                  }
                ]
              },
              {
                "ko": "싱싱하다",
                "hanja": "",
                "en": "fresh",
                "vi": "tươi ngon, tươi mát (rau củ, hoa quả, cá)",
                "examples": [
                  {
                    "ko": "시장에 가면 싱싱한 과일과 채소를 살 수 있어요.",
                    "vi": "Đi chợ truyền thống có thể mua được hoa quả và rau củ tươi ngon."
                  },
                  {
                    "ko": "생선이 아주 싱싱해서 회로 먹기 좋아요.",
                    "vi": "Cá rất tươi ngon nên thích hợp để ăn gỏi sashimi."
                  }
                ]
              },
              {
                "ko": "들르다",
                "hanja": "",
                "en": "to stop by / drop by",
                "vi": "ghé qua, tạt vào (trên đường đi)",
                "examples": [
                  {
                    "ko": "퇴근하는 길에 마트에 들러서 우유를 샀어요.",
                    "vi": "Trên đường tan làm về tôi tiện ghé siêu thị mua sữa."
                  },
                  {
                    "ko": "집에 가는 길에 잠깐 우리 집에 들렀다 갈래?",
                    "vi": "Trên đường về nhà bạn có muốn tiện ghé qua nhà tôi một lát không?"
                  }
                ]
              }
            ]
          }
        ],
        "dialogues": [
          {
            "shortTitle": "Listening 0",
            "title": "Listening 0 · Khởi động: Đi tập về và quên tắt đèn phòng (전기 요금과 고지서)",
            "image": null,
            "audioText": "샤오밍 학생, 어디 갔다 와요? 네, 아주머니. 운동하고 오는 길에 장 좀 봐 왔어요. 그래요? 방에 불도 켜 있고 텔레비전 소리도 들려서 집에 있는 줄 알았어요. 죄송합니다. 나가면서 불 끄는 걸 잊었네요. 이거 관리비 고지서예요. 보니까 전기 요금이 다른 방보다 많이 나왔네요. 좀 아껴 써야겠어요.",
            "lines": [
              {
                "speaker": "여",
                "ko": "샤오밍 학생, 어디 갔다 와요?",
                "vi": "Xiao Ming, em đi đâu về vậy?"
              },
              {
                "speaker": "남",
                "ko": "네, 아주머니. 운동하고 오는 길에 장 좀 봐 왔어요.",
                "vi": "Dạ, thưa cô. Trên đường đi tập thể dục về, em tiện mua ít đồ ăn."
              },
              {
                "speaker": "여",
                "ko": "그래요? 방에 불도 켜 있고 텔레비전 소리도 들려서 집에 있는 줄 알았어요.",
                "vi": "Vậy à? Thấy đèn trong phòng vẫn bật và nghe tiếng TV nên cô tưởng em đang ở nhà."
              },
              {
                "speaker": "남",
                "ko": "죄송합니다. 나가면서 불 끄는 걸 잊었네요.",
                "vi": "Em xin lỗi ạ. Lúc ra ngoài em quên tắt đèn mất."
              },
              {
                "speaker": "여",
                "ko": "이거 관리비 고지서예요. 보니까 전기 요금이 다른 방보다 많이 나왔네요. 좀 아껴 써야겠어요.",
                "vi": "Đây là hóa đơn phí quản lý. Xem thì tiền điện của em cao hơn các phòng khác đấy. Em nên tiết kiệm một chút nhé."
              }
            ],
            "notes": [
              "-는 길에: Diễn tả một hành động tiện thể làm trong lúc đang trên đường di chuyển (운동하고 오는 길에 장 좀 봐 왔어요: Tiện đường tập thể dục về em ghé mua đồ).",
              "-(으)ㄴ/는 줄 알았다: Tưởng là... (nghĩ sai về một thực tế: 집에 있는 줄 알았어요 - Cô cứ tưởng em đang ở nhà).",
              "아껴 쓰다: Dùng dè sẻn, tiết kiệm (전기 요금을 아껴 써야겠어요)."
            ],
            "vocab": [
              {
                "ko": "어디 갔다 오다",
                "vi": "đi đâu về",
                "en": "to have been where and returned"
              },
              {
                "ko": "장(을) 보다",
                "vi": "đi chợ, mua sắm đồ ăn",
                "en": "to go grocery shopping"
              },
              {
                "ko": "불(을) 끄다",
                "vi": "tắt đèn",
                "en": "to turn off the light"
              },
              {
                "ko": "고지서",
                "vi": "giấy báo nộp tiền, hóa đơn",
                "en": "bill / payment notice"
              },
              {
                "ko": "전기 요금",
                "vi": "tiền điện sinh hoạt",
                "en": "electricity bill"
              },
              {
                "ko": "아껴 쓰다",
                "vi": "tiết kiệm, dùng dè sẻn",
                "en": "to use sparingly"
              },
              {
                "ko": "관리비",
                "vi": "phí quản lý nhà",
                "en": "maintenance fee"
              }
            ],
            "comprehension": [
              {
                "question": "샤오밍은 운동하고 오는 길에 무엇을 했습니까?",
                "options": [
                  "마트에서 장을 봐 왔다",
                  "세탁소에 들러 양복을 찾았다",
                  "은행에 가서 관리비를 냈다",
                  "도서관에서 책을 빌렸다"
                ],
                "correctIndex": 0,
                "explanation": "Xiao Ming trả lời rõ ràng: '운동하고 오는 길에 장 좀 봐 왔어요.'"
              },
              {
                "question": "아주머니가 샤오밍에게 한 말 중 맞는 것은 무엇입니까?",
                "options": [
                  "불을 잘 끄고 다녀서 칭찬했다",
                  "전기 요금이 다른 방보다 많이 나왔으니 아껴 써야 한다고 했다",
                  "이번 달 관리비는 낼 필요가 없다고 했다",
                  "방을 당장 빼야 한다고 했다"
                ],
                "correctIndex": 1,
                "explanation": "Người cô nhắc nhở: '보니까 전기 요금이 다른 방보다 많이 나왔네요. 좀 아껴 써야겠어요.'"
              }
            ]
          },
          {
            "shortTitle": "Listening 1",
            "title": "Listening 1 · Kelly bị cắt điện do nợ tiền điện 3 tháng (밀린 전기 요금과 연체료)",
            "image": "images/lesson15/image 1.png",
            "audioText": "아주머니, 제 방에 전기가 안 들어와요. 전기가 안 들어온다고요? 다른 방은 다 괜찮은데…… 혹시 전기 요금을 안 낸 거 아니에요? 네? 전기 요금을 제가 내야 돼요? 전에 살던 집에서는 관리비에 포함됐는데요. 여기선 따로 내야 돼요. 고지서 못 받았어요? 잠시만요. 이거 말씀인가요? 몇 번 받았는데 무슨 내용인지 몰랐어요. 이게 고지서예요. 전기 요금이 세 달이나 밀렸네요. 그럼 전기가 다시 들어오게 하려면 어떻게 해야 돼요? 밀린 요금을 빨리 내세요. 아마 연체료가 꽤 될걸요. 네, 알겠습니다.",
            "lines": [
              {
                "speaker": "켈리",
                "ko": "아주머니, 제 방에 전기가 안 들어와요.",
                "vi": "Cô ơi, phòng của cháu không có điện."
              },
              {
                "speaker": "아주머니",
                "ko": "전기가 안 들어온다고요? 다른 방은 다 괜찮은데…… 혹시 전기 요금을 안 낸 거 아니에요?",
                "vi": "Không có điện à? Các phòng khác vẫn bình thường mà… Có khi nào cháu chưa đóng tiền điện không?"
              },
              {
                "speaker": "켈리",
                "ko": "네? 전기 요금을 제가 내야 돼요? 전에 살던 집에서는 관리비에 포함됐는데요.",
                "vi": "Dạ? Cháu phải tự đóng tiền điện ạ? Ở nhà trước cháu ở thì tiền điện đã bao gồm trong phí quản lý rồi."
              },
              {
                "speaker": "아주머니",
                "ko": "여기선 따로 내야 돼요. 고지서 못 받았어요?",
                "vi": "Ở đây phải đóng riêng chứ. Cháu không nhận được giấy báo à?"
              },
              {
                "speaker": "켈리",
                "ko": "잠시만요. 이거 말씀인가요? 몇 번 받았는데 무슨 내용인지 몰랐어요.",
                "vi": "Cô đợi chút. Ý cô là tờ giấy này ạ? Cháu nhận mấy lần rồi nhưng không biết nội dung là gì."
              },
              {
                "speaker": "아주머니",
                "ko": "이게 고지서예요. 전기 요금이 세 달이나 밀렸네요.",
                "vi": "Đây chính là giấy báo tiền điện đấy. Tiền điện của cháu bị nợ dồn lại tới tận 3 tháng rồi."
              },
              {
                "speaker": "켈리",
                "ko": "그럼 전기가 다시 들어오게 하려면 어떻게 해야 돼요?",
                "vi": "Vậy để làm cho có điện trở lại thì cháu phải làm thế nào ạ?"
              },
              {
                "speaker": "아주머니",
                "ko": "밀린 요금을 빨리 내세요. 아마 연체료가 꽤 될걸요.",
                "vi": "Hãy mau đi đóng khoản tiền đang nợ đi. Chắc là tiền phạt trễ hạn cũng khá nhiều đấy."
              },
              {
                "speaker": "켈리",
                "ko": "네, 알겠습니다.",
                "vi": "Dạ, cháu hiểu rồi ạ."
              }
            ],
            "notes": [
              "V/A + 는/(으)ㄴ지, N + 인지: Cấu trúc gián tiếp chỉ sự nghi vấn (무슨 내용인지 몰랐어요: Cháu không biết nội dung là gì).",
              "V-게 하다: Làm cho / tác động để việc gì diễn ra (전기가 다시 들어오게 하려면: Để làm cho điện có lại thì...).",
              "A/V-(으)ㄹ걸요: Dự đoán của người nói (연체료가 꽤 될걸요: Chắc là tiền phạt quá hạn cũng khá nhiều đấy)."
            ],
            "vocab": [
              {
                "ko": "전기가 들어오다",
                "vi": "có điện lại, điện được cấp vào",
                "en": "electricity is connected"
              },
              {
                "ko": "혹시",
                "vi": "có khi nào, liệu rằng",
                "en": "by any chance"
              },
              {
                "ko": "포함되다",
                "vi": "được bao gồm",
                "en": "to be included"
              },
              {
                "ko": "따로 내다",
                "vi": "đóng riêng, trả riêng",
                "en": "to pay separately"
              },
              {
                "ko": "말씀인가요",
                "vi": "ý bác muốn nói là...",
                "en": "are you referring to..."
              },
              {
                "ko": "밀리다",
                "vi": "bị nợ dồn đọng lại",
                "en": "to be in arrears"
              },
              {
                "ko": "세 달이나",
                "vi": "tận 3 tháng (nhấn mạnh số lượng)",
                "en": "as many as 3 months"
              },
              {
                "ko": "연체료",
                "vi": "phí trễ hạn, tiền phạt quá hạn",
                "en": "late fee"
              },
              {
                "ko": "꽤",
                "vi": "khá là, tương đối",
                "en": "quite / fairly"
              }
            ],
            "comprehension": [
              {
                "question": "켈리의 방에 전기가 들어오지 않는 원인은 무엇입니까?",
                "options": [
                  "태풍 때문에 동네 전체가 정전돼서",
                  "전기 요금을 석 달 동안 내지 않아서",
                  "방에 있는 전등이 고장 나서",
                  "관리실에서 공사를 하고 있어서"
                ],
                "correctIndex": 1,
                "explanation": "Cô chủ nhà xem giấy báo và nói: '전기 요금이 세 달이나 밀렸네요.' (Do nợ tiền điện 3 tháng)."
              },
              {
                "question": "켈리가 전기를 다시 들어오게 하기 위해 해야 할 일은 무엇입니까?",
                "options": [
                  "다른 집으로 이사를 간다",
                  "새 전등을 사서 단다",
                  "밀린 전기 요금과 연체료를 빨리 낸다",
                  "부동산에 가서 계약서를 다시 쓴다"
                ],
                "correctIndex": 2,
                "explanation": "Chủ nhà hướng dẫn: '밀린 요금을 빨리 내세요. 아마 연체료가 꽤 될걸요.'"
              }
            ]
          },
          {
            "shortTitle": "Listening 2",
            "title": "Listening 2 · Julien đi giặt lại áo vest cho buổi phỏng vấn (세탁소와 아끼는 양복)",
            "image": "images/lesson15/image 2.png",
            "audioText": "이거 지난주에 맡겼던 양복인데, 소매에 이상한 얼룩이 생겼어요. 그래요? 맡기시기 전에는 문제가 없었어요? 네, 산 지 얼마 안 된 옷이에요. 몇 번 입지도 않았고요. 저희 직원이 실수한 모양이네요. 제가 확인했어야 했는데…… 정말 죄송합니다. 다시 세탁해 드리겠습니다. 저 내일 이 옷을 꼭 입지 않으면 안 돼요. 중요한 면접이 있거든요. 무슨 일이 있어도 오늘까지 해 놓을 테니까 저녁에 아무 때나 오세요. 그럼 8시쯤 운동 갔다 오는 길에 들를게요. 아끼는 옷이니까 잘 좀 부탁드립니다.",
            "lines": [
              {
                "speaker": "줄리앙",
                "ko": "이거 지난주에 맡겼던 양복인데, 소매에 이상한 얼룩이 생겼어요.",
                "vi": "Đây là bộ vest tôi gửi tuần trước, nhưng ở tay áo lại có vết bẩn lạ."
              },
              {
                "speaker": "세탁소 주인",
                "ko": "그래요? 맡기시기 전에는 문제가 없었어요?",
                "vi": "Vậy sao? Trước khi gửi giặt thì không có vấn đề gì chứ ạ?"
              },
              {
                "speaker": "줄리앙",
                "ko": "네, 산 지 얼마 안 된 옷이에요. 몇 번 입지도 않았고요.",
                "vi": "Vâng, quần áo mới mua chưa bao lâu mà. Tôi cũng chưa mặc mấy lần."
              },
              {
                "speaker": "세탁소 주인",
                "ko": "저희 직원이 실수한 모양이네요. 제가 확인했어야 했는데…… 정말 죄송합니다. 다시 세탁해 드리겠습니다.",
                "vi": "Có vẻ như nhân viên bên tôi đã sơ suất. Đáng lẽ tôi phải kiểm tra lại… Thật sự xin lỗi bạn. Tôi sẽ giặt lại ngay."
              },
              {
                "speaker": "줄리앙",
                "ko": "저 내일 이 옷을 꼭 입지 않으면 안 돼요. 중요한 면접이 있거든요.",
                "vi": "Ngày mai tôi nhất định phải mặc bộ này. Tôi có một buổi phỏng vấn quan trọng."
              },
              {
                "speaker": "세탁소 주인",
                "ko": "무슨 일이 있어도 오늘까지 해 놓을 테니까 저녁에 아무 때나 오세요.",
                "vi": "Dù có chuyện gì đi nữa tôi cũng sẽ làm xong trong hôm nay, nên tối nay bạn cứ ghé lúc nào cũng được."
              },
              {
                "speaker": "줄리앙",
                "ko": "그럼 8시쯤 운동 갔다 오는 길에 들를게요. 아끼는 옷이니까 잘 좀 부탁드립니다.",
                "vi": "Vậy khoảng 8 giờ trên đường đi tập về tôi sẽ ghé qua. Đây là bộ đồ tôi rất quý nên nhờ bác làm cẩn thận giúp nhé."
              }
            ],
            "notes": [
              "V-지 않으면 안 되다: Bắt buộc phải mặc bộ vest (내일 이 옷을 꼭 입지 않으면 안 돼요).",
              "V-(으)ㄹ 테니까: Thể hiện sự đảm bảo/ý chí chuẩn bị trước của người nói (오늘까지 해 놓을 테니까).",
              "V-는 길에: Tiện đường đi tập về (운동 갔다 오는 길에 들를게요)."
            ],
            "vocab": [
              {
                "ko": "맡기다",
                "vi": "gửi gắm, giao đồ cho giặt",
                "en": "to entrust / leave items"
              },
              {
                "ko": "소매",
                "vi": "tay áo",
                "en": "sleeve"
              },
              {
                "ko": "얼룩",
                "vi": "vết bẩn, vết ố",
                "en": "stain / spot"
              },
              {
                "ko": "산 지 얼마 안 되다",
                "vi": "mới mua chưa được bao lâu",
                "en": "haven't been long since bought"
              },
              {
                "ko": "실수한 모양이다",
                "vi": "dường như đã sơ suất mắc lỗi",
                "en": "seems to have made a mistake"
              },
              {
                "ko": "면접",
                "vi": "buổi phỏng vấn",
                "en": "interview"
              },
              {
                "ko": "해 놓다",
                "vi": "làm sẵn, chuẩn bị xong trước",
                "en": "to have done ready"
              },
              {
                "ko": "아무 때나",
                "vi": "bất cứ lúc nào",
                "en": "anytime"
              },
              {
                "ko": "들르다",
                "vi": "ghé qua, tạt vào",
                "en": "to drop by"
              },
              {
                "ko": "아끼는 옷",
                "vi": "bộ quần áo trân quý, giữ gìn",
                "en": "cherished clothing"
              }
            ],
            "comprehension": [
              {
                "question": "줄리앙이 세탁소를 다시 찾아간 이유는 무엇입니까?",
                "options": [
                  "세탁소에 다른 옷을 맡기러 갔다",
                  "맡겼던 양복 소매에 이상한 얼룩이 생겨서",
                  "세탁 비용을 환불받기 위해서",
                  "세탁소 주인과 면접 준비를 하려고"
                ],
                "correctIndex": 1,
                "explanation": "Julien nói ngay câu mở đầu: '이거 지난주에 맡겼던 양복인데, 소매에 이상한 얼룩이 생겼어요.'"
              },
              {
                "question": "줄리앙은 언제 세탁소에 다시 들르기로 했습니까?",
                "options": [
                  "내일 아침 면접을 보러 가는 길에",
                  "오늘 저녁 8시쯤 운동하고 오는 길에",
                  "다음 주 주말에 한가할 때",
                  "세탁소 주인이 집으로 가져다줄 때"
                ],
                "correctIndex": 1,
                "explanation": "Julien chốt lại: '그럼 8시쯤 운동 갔다 오는 길에 들를게요.'"
              }
            ]
          },
          {
            "shortTitle": "Listening 3",
            "title": "Listening 3 · Nhà vệ sinh tầng trên bị rò rỉ nước (화장실 천장 누수와 수리)",
            "image": "images/lesson15/image 3.png",
            "audioText": "누구세요? 안녕하세요? 아래층에 사는 사람인데요. 네, 무슨 일이세요? 우리 집 화장실 천장에서 물이 새서 왔어요. 여기 화장실에 무슨 문제가 있는 것 같은데요. 우리 집 화장실은 아무 문제가 없는데요. 우리 집 문제가 아닐걸요. 혹시 하수구가 막힌 건 아닐까요? 그러고 보니 요즘 물이 잘 안 내려가긴 했는데…… 와서 보시면 아시겠지만 천장에서 물이 똑똑 떨어져요. 그 정도예요? 그러면 어떻게 하죠? 수리 기사를 불러서 무슨 문제가 있는지 확인해 주세요. 네, 그럼 바로 전화하겠습니다. 불편하게 해 드려서 죄송합니다. 아니에요. 그럴 수도 있죠. 그럼 부탁드립니다.",
            "lines": [
              {
                "speaker": "남",
                "ko": "누구세요?",
                "vi": "Ai vậy ạ?"
              },
              {
                "speaker": "여",
                "ko": "안녕하세요? 아래층에 사는 사람인데요.",
                "vi": "Xin chào, tôi là người sống ở tầng dưới."
              },
              {
                "speaker": "남",
                "ko": "네, 무슨 일이세요?",
                "vi": "Vâng, có việc gì vậy ạ?"
              },
              {
                "speaker": "여",
                "ko": "우리 집 화장실 천장에서 물이 새서 왔어요. 여기 화장실에 무슨 문제가 있는 것 같은데요.",
                "vi": "Trần nhà vệ sinh nhà tôi bị rò nước nên tôi sang đây. Hình như nhà vệ sinh bên này có vấn đề gì đó."
              },
              {
                "speaker": "남",
                "ko": "우리 집 화장실은 아무 문제가 없는데요. 우리 집 문제가 아닐걸요.",
                "vi": "Nhà vệ sinh nhà tôi đâu có vấn đề gì. Chắc không phải do nhà tôi đâu."
              },
              {
                "speaker": "여",
                "ko": "혹시 하수구가 막힌 건 아닐까요?",
                "vi": "Có khi nào ống cống thoát nước bị tắc không ạ?"
              },
              {
                "speaker": "남",
                "ko": "그러고 보니 요즘 물이 잘 안 내려가긴 했는데……",
                "vi": "Nghĩ lại thì dạo gần đây nước cũng không thoát tốt lắm thật..."
              },
              {
                "speaker": "여",
                "ko": "와서 보시면 아시겠지만 천장에서 물이 똑똑 떨어져요.",
                "vi": "Bác cứ sang xem thì sẽ biết, nước trên trần nhà đang nhỏ tong tỏng xuống đấy."
              },
              {
                "speaker": "남",
                "ko": "그 정도예요? 그러면 어떻게 하죠?",
                "vi": "Nghiêm trọng đến mức đó cơ à? Vậy giờ phải làm sao đây?"
              },
              {
                "speaker": "여",
                "ko": "수리 기사를 불러서 무슨 문제가 있는지 확인해 주세요.",
                "vi": "Bác vui lòng gọi thợ sửa chữa đến kiểm tra xem vấn đề là gì giúp tôi với."
              },
              {
                "speaker": "남",
                "ko": "네, 그럼 바로 전화하겠습니다. 불편하게 해 드려서 죄송합니다.",
                "vi": "Vâng, vậy tôi sẽ gọi điện ngay. Xin lỗi vì đã làm phiền và gây bất tiện cho bác."
              },
              {
                "speaker": "여",
                "ko": "아니에요. 그럴 수도 있죠. 그럼 부탁드립니다.",
                "vi": "Không có gì, chuyện đó trong sinh hoạt cũng có thể xảy ra mà. Vậy nhờ bác nhé."
              }
            ],
            "notes": [
              "A/V-(으)ㄹ걸요: Diễn tả phỏng đoán của người nói (우리 집 문제가 아닐걸요: Chắc là không phải lỗi do nhà tôi đâu).",
              "V-게 해 드리다: Kính ngữ của -게 하다 (불편하게 해 드려서 죄송합니다: Thành thật xin lỗi vì đã làm bác bất tiện).",
              "똑똑 떨어지다: Nước nhỏ giọt tong tỏng."
            ],
            "vocab": [
              {
                "ko": "아래층",
                "vi": "tầng dưới",
                "en": "lower floor / downstairs"
              },
              {
                "ko": "천장",
                "vi": "trần nhà",
                "en": "ceiling"
              },
              {
                "ko": "물이 새다",
                "vi": "rò rỉ nước",
                "en": "water leaks"
              },
              {
                "ko": "하수구",
                "vi": "cống, ống thoát nước",
                "en": "drain / sewer"
              },
              {
                "ko": "물이 내려가다",
                "vi": "nước chảy rút đi, thoát nước",
                "en": "water drains"
              },
              {
                "ko": "똑똑 떨어지다",
                "vi": "nhỏ từng giọt tong tỏng",
                "en": "drips drop by drop"
              },
              {
                "ko": "그 정도이다",
                "vi": "đến mức độ đó cơ à",
                "en": "to that extent"
              },
              {
                "ko": "수리 기사",
                "vi": "thợ kỹ thuật sửa chữa",
                "en": "repair technician"
              },
              {
                "ko": "불편하게 하다",
                "vi": "làm cho bất tiện, phiền hà",
                "en": "to cause inconvenience"
              }
            ],
            "comprehension": [
              {
                "question": "아래층 여자가 위층 남자를 찾아온 이유는 무엇입니까?",
                "options": [
                  "위층에서 쿵쿵거리는 소음이 심해서",
                  "화장실 천장에서 물이 새고 있어서",
                  "청소 도구를 빌리기 위해서",
                  "관리비 고지서를 전해주려고"
                ],
                "correctIndex": 1,
                "explanation": "Người phụ nữ giải thích: '우리 집 화장실 천장에서 물이 새서 왔어요.'"
              },
              {
                "question": "대화 내용으로 보아 남자가 앞으로 취할 행동은 무엇입니까?",
                "options": [
                  "당장 집주인에게 이사를 가겠다고 말한다",
                  "바로 수리 기사에게 전화해서 확인을 부탁한다",
                  "화장실 문을 잠그고 사용하지 않는다",
                  "경찰에 소음 신고를 한다"
                ],
                "correctIndex": 1,
                "explanation": "Người nam nói: '네, 그럼 바로 전화하겠습니다. (gọi thợ sửa chữa)'"
              }
            ]
          },
          {
            "shortTitle": "Listening 4",
            "title": "Listening 4 · Trả phòng trước hạn hợp đồng và tìm người ở thay (중도 퇴실과 계약 기간)",
            "image": "images/lesson15/image 4.png",
            "audioText": "누구세요? 안녕하세요? 저 아래층 사는 학생인데요. 바바라 학생이 무슨 일이에요? 집에 무슨 문제라도 있어요? 저기…… 이번 달까지만 살고 이사해야 될 것 같아서요. 방을 빼겠다고요? 아직 계약 기간도 많이 남았는데…… 이렇게 갑자기 나가겠다고 하면 곤란하죠. 죄송해요. 사정이 생겨서 갑자기 귀국하게 됐어요. 그럼 어쩔 수 없죠. 그런데 대신 들어올 사람을 구해 놓고 나가지 않으면 안 돼요. 그럼 제가 어떻게 하면 될까요? 나도 부동산에 전화하겠지만 바바라 학생도 다른 부동산에 말해 놓으세요. 그리고 인터넷에 광고 글을 올려놓으면 빨리 사람을 구할 수 있을걸요. 네, 알겠습니다. 만약 제가 이사 가기 전까지 사람을 못 구하면 어떻게 되는 거죠? 계약 기간이 끝나기 전에 나가는 거니까 다른 사람이 들어오기 전까지 방세를 내야 돼요. 그래요? 그럼 빨리 서둘러야겠네요.",
            "lines": [
              {
                "speaker": "남",
                "ko": "누구세요?",
                "vi": "Ai vậy ạ?"
              },
              {
                "speaker": "여",
                "ko": "안녕하세요? 저 아래층 사는 학생인데요.",
                "vi": "Cháu chào bác, cháu là sinh viên ở tầng dưới ạ."
              },
              {
                "speaker": "남",
                "ko": "바바라 학생이 무슨 일이에요? 집에 무슨 문제라도 있어요?",
                "vi": "Cháu Barbara có chuyện gì thế? Phòng cháu có vấn đề gì à?"
              },
              {
                "speaker": "여",
                "ko": "저기…… 이번 달까지만 살고 이사해야 될 것 같아서요.",
                "vi": "Dạ chuyện là... cháu nghĩ chắc cháu chỉ ở đến hết tháng này rồi phải chuyển đi ạ."
              },
              {
                "speaker": "남",
                "ko": "방을 빼겠다고요? 아직 계약 기간도 많이 남았는데…… 이렇게 갑자기 나가겠다고 하면 곤란하죠.",
                "vi": "Cháu định trả phòng ư? Hợp đồng vẫn còn dài mà... Đột ngột nói rời đi thế này thì bác khó xử lắm."
              },
              {
                "speaker": "여",
                "ko": "죄송해요. 사정이 생겨서 갑자기 귀국하게 됐어요.",
                "vi": "Cháu xin lỗi bác. Do có việc riêng đột xuất nên cháu phải về nước gấp ạ."
              },
              {
                "speaker": "남",
                "ko": "그럼 어쩔 수 없죠. 그런데 대신 들어올 사람을 구해 놓고 나가지 않으면 안 돼요.",
                "vi": "Thế thì cũng đành chịu vậy. Nhưng cháu bắt buộc phải tìm người khác vào ở thay rồi mới được rời đi đấy."
              },
              {
                "speaker": "여",
                "ko": "그럼 제가 어떻게 하면 될까요?",
                "vi": "Vậy cháu nên làm thế nào ạ?"
              },
              {
                "speaker": "남",
                "ko": "나도 부동산에 전화하겠지만 바바라 학생도 다른 부동산에 말해 놓으세요. 그리고 인터넷에 광고 글을 올려놓으면 빨리 사람을 구할 수 있을걸요.",
                "vi": "Bác cũng sẽ gọi cho văn phòng bất động sản, nhưng cháu cũng hãy đi liên hệ các bên môi giới khác nữa nhé. Và nếu đăng bài quảng cáo lên mạng thì chắc là sẽ nhanh tìm được người thôi."
              },
              {
                "speaker": "여",
                "ko": "네, 알겠습니다. 만약 제가 이사 가기 전까지 사람을 못 구하면 어떻게 되는 거죠?",
                "vi": "Dạ cháu hiểu rồi. Nếu trước khi chuyển đi mà cháu vẫn chưa tìm được người thì sẽ thế nào ạ?"
              },
              {
                "speaker": "남",
                "ko": "계약 기간이 끝나기 전에 나가는 거니까 다른 사람이 들어오기 전까지 방세를 내야 돼요.",
                "vi": "Vì cháu chuyển đi trước khi hết hạn hợp đồng nên cho đến khi có người khác vào ở thì cháu vẫn phải trả tiền phòng đấy."
              },
              {
                "speaker": "여",
                "ko": "그래요? 그럼 빨리 서둘러야겠네요.",
                "vi": "Vậy ạ? Thế thì cháu phải nhanh chóng làm gấp thôi."
              }
            ],
            "notes": [
              "방을 빼다: Trả phòng thuê, dọn đồ chuyển đi nơi khác.",
              "V-지 않으면 안 되다: Bắt buộc phải tìm người thay thế (구해 놓고 나가지 않으면 안 돼요).",
              "A/V-(으)ㄹ걸요: Dự đoán phỏng đoán (빨리 사람을 구할 수 있을걸요: Chắc là sẽ nhanh tìm được người thôi)."
            ],
            "vocab": [
              {
                "ko": "방을 빼다",
                "vi": "trả phòng, dọn đồ đi",
                "en": "to vacate room"
              },
              {
                "ko": "계약 기간",
                "vi": "thời hạn hợp đồng",
                "en": "contract term"
              },
              {
                "ko": "곤란하다",
                "vi": "khó xử, nan giải",
                "en": "to be difficult / awkward"
              },
              {
                "ko": "귀국하다",
                "vi": "về nước",
                "en": "to return to one's home country"
              },
              {
                "ko": "어쩔 수 없다",
                "vi": "không còn cách nào khác, đành chịu",
                "en": "cannot be helped"
              },
              {
                "ko": "대신",
                "vi": "thay thế, người thay",
                "en": "instead / substitute"
              },
              {
                "ko": "부동산",
                "vi": "văn phòng môi giới nhà đất",
                "en": "real estate agency"
              },
              {
                "ko": "광고 글",
                "vi": "bài đăng quảng cáo",
                "en": "advertisement post"
              },
              {
                "ko": "방세",
                "vi": "tiền thuê phòng",
                "en": "room rent"
              },
              {
                "ko": "서두르다",
                "vi": "khẩn trương, vội vã làm nhanh",
                "en": "to hurry / rush"
              }
            ],
            "comprehension": [
              {
                "question": "바바라가 계약 기간이 끝나기 전에 갑자기 이사를 가려는 이유는 무엇입니까?",
                "options": [
                  "방에 곰팡이가 피어서",
                  "사정이 생겨서 갑자기 귀국하게 되어서",
                  "더 싼 집을 찾아서",
                  "학교 기숙사에 당첨되어서"
                ],
                "correctIndex": 1,
                "explanation": "Barbara giải thích: '사정이 생겨서 갑자기 귀국하게 됐어요.'"
              },
              {
                "question": "이사 가기 전까지 대신 들어올 사람을 구하지 못하면 어떻게 됩니까?",
                "options": [
                  "보증금을 2배로 돌려받는다",
                  "새 사람이 들어올 때까지 방세를 계속 내야 한다",
                  "주인에게 벌금을 물어야 한다",
                  "귀국을 할 수 없다"
                ],
                "correctIndex": 1,
                "explanation": "Chủ nhà giải thích quy tắc: '계약 기간이 끝나기 전에 나가는 거니까 다른 사람이 들어오기 전까지 방세를 내야 돼요.'"
              }
            ]
          }
        ],
        "speaking": {
          "title": "Thực hành giao tiếp: Thông báo quy định sinh hoạt & Xử lý sự cố nhà ở",
          "guide": "Sử dụng các cấu trúc -게 하다, -(으)ㄹ걸요, -지 않으면 안 되다 và -는 길에 để thông báo quy định, xử lý các tình huống nhà ở.",
          "prompts": [
            "Tình huống 1: 한국학과 수강 신청 안내 (Đăng ký học phần: 1학년 신입생은 한국사 개론을 포함해서 반드시 3과목 이상 신청해야 합니다).",
            "Tình huống 2: 쓰레기 분리 배출 안내 (Phân loại rác: 재활용 쓰레기는 종류별로 모아서 버리고, 음식물 쓰레기는 전용 봉투에 담아 버려야 합니다).",
            "Tình huống 3: 기말 보고서 제출 안내 (Nộp bài cuối kỳ: 7월 10일 오후 6시까지 A4 용지 5페이지 이상 제출하지 않으면 안 됩니다).",
            "Tình huống 4: 봄철 건강 관리 안내 (Chăm sóc sức khỏe: 과일/채소는 30초 이상 씻어 먹고, 외출 후에는 손을 씻도록 합시다)."
          ],
          "sampleAnswer": "A: 안녕하세요, 아주머니. 원룸 계약 기간이 다음 달에 끝나는데 재계약하려면 어떻게 해야 돼요?\nB: 계속 살 거면 계약 만료 1달 전까지 알려 주지 않으면 안 돼요. 다음 주까지는 말씀해 주세요.\nA: 네, 알겠습니다. 그리고 지난주부터 세면대 물이 잘 안 내려가는데 혹시 수리 기사를 불러 주실 수 있을까요?\nB: 그래요? 하수구가 막힌 모양이네요. 오늘 오후에 기사님께 연락해서 바로 확인하게 해 줄게요.\nA: 감사합니다. 오늘 퇴근하는 길에 편의점에 들러서 쓰레기 종량제 봉투도 사 와야겠어요."
        },
        "reading": {
          "title": "Đọc hiểu: Quán cà phê tài chính - Bí quyết tiết kiệm chi phí sinh hoạt (재테크 카페 - 돈을 아끼는 방법)",
          "image": "images/lesson15/image 5.png",
          "passageHtml": "\n      <div style=\"font-family:'Malgun Gothic', sans-serif; line-height:1.75; color:#1e293b;\">\n        <div style=\"text-align:center; margin-bottom:18px;\">\n          <span style=\"background:#e0f2fe; color:#0369a1; padding:3px 12px; border-radius:12px; font-size:0.85rem; font-weight:700;\">재테크 카페 (Quán cà phê tài chính)</span>\n          <h3 style=\"font-size:1.4rem; color:#0f172a; margin-top:8px; font-weight:800;\">돈을 아끼는 방법 (Cách tiết kiệm tiền)</h3>\n        </div>\n\n        <p style=\"margin-bottom:12px; text-indent:1em;\">\n          부자가 되려면 작은 돈부터 아껴 써야 합니다. <b>'티끌 모아 태산'</b>이라는 말도 있지요? 그럼 어떻게 해야 돈을 아낄 수 있을까요?\n        </p>\n\n        <div style=\"background:#f8fafc; border-left:4px solid #0284c7; padding:12px 16px; margin-bottom:12px; border-radius:0 8px 8px 0;\">\n          <b style=\"color:#0369a1;\">첫째, 영수증을 모으고 가계부를 씁니다.</b><br>\n          어디에 어떻게 돈을 사용하고 있는지 알아야 돈을 절약할 수 있습니다. 매일 기록하면 불필요한 낭비를 쉽게 찾아낼 수 있습니다.\n        </div>\n\n        <div style=\"background:#f8fafc; border-left:4px solid #10b981; padding:12px 16px; margin-bottom:12px; border-radius:0 8px 8px 0;\">\n          <b style=\"color:#047857;\">둘째, 관리비를 줄이지 않으면 안 됩니다.</b><br>\n          사용하지 않는 전기 <b>플러그</b>를 뽑아 두고, 설거지할 때에는 물을 계속 틀어 놓지 않습니다. 그리고 사람이 없는 방의 불도 끕니다. 특히 겨울철에 가족들에게 <b>내복</b>을 입게 하면 난방비를 크게 아낄 수 있습니다.\n        </div>\n\n        <div style=\"background:#f8fafc; border-left:4px solid #f59e0b; padding:12px 16px; margin-bottom:12px; border-radius:0 8px 8px 0;\">\n          <b style=\"color:#b45309;\">셋째, 알뜰하게 쇼핑합니다.</b><br>\n          퇴근하는 길에 마트에 들러서 <b>세일하는 식품</b>을 사면 식비를 절약할 수 있습니다. 직접 요리해서 먹으면 외식비도 아낄 수 있고 건강에도 좋습니다.\n        </div>\n\n        <p style=\"margin-top:14px; text-indent:1em; color:#334155;\">\n          돈을 아끼는 방법, 모두가 알고 있는 쉬운 것들이지만 <b>실천하기는 쉽지 않습니다</b>. 미리 목표를 정하고 작은 것부터 차근차근 실천합시다!\n        </p>\n\n        <div style=\"margin-top:20px; padding:14px; background:#eff6ff; border-radius:10px; border:1px solid #bfdbfe;\">\n          <h4 style=\"color:#1d4ed8; font-size:1rem; margin-bottom:8px;\">🇻🇳 Bản dịch tiếng Việt</h4>\n          <p style=\"font-size:0.92rem; color:#334155; line-height:1.6; margin-bottom:8px;\">\n            Muốn trở nên giàu có thì trước hết phải biết tiết kiệm từ những khoản tiền nhỏ nhất. Người xưa có câu <i>\"Tích tiểu thành đại\" (티끌 모아 태산)</i> phải không? Vậy thì chúng ta phải làm thế nào để tiết kiệm tiền?\n          </p>\n          <ul style=\"font-size:0.9rem; color:#475569; padding-left:20px; line-height:1.6;\">\n            <li><b>Thứ nhất:</b> Giữ lại hóa đơn và ghi chép sổ chi tiêu (가계부). Phải biết rõ tiền đang được dùng vào việc gì và như thế nào thì mới có thể tiết kiệm được.</li>\n            <li><b>Thứ hai:</b> Bắt buộc phải cắt giảm chi phí sinh hoạt (관리비). Rút phích cắm điện (플러그) khi không dùng, khi rửa bát không để vòi nước xả liên tục, tắt đèn phòng không có người. Đặc biệt vào mùa đông, nếu cho người nhà mặc đồ lót giữ nhiệt (내복) thì sẽ tiết kiệm đáng kể tiền sưởi.</li>\n            <li><b>Thứ ba:</b> Mua sắm thông minh tiết kiệm (알뜰하게). Trên đường tan làm về ghé siêu thị mua thực phẩm giảm giá để tiết kiệm tiền ăn. Tự nấu ăn ở nhà vừa tiết kiệm tiền ăn ngoài (외식비) vừa tốt cho sức khỏe.</li>\n          </ul>\n        </div>\n      </div>\n    ",
          "questions": [
            {
              "question": "글의 내용과 일치하지 않는 것은 무엇입니까?",
              "options": [
                "가계부를 쓰면 돈을 어디에 썼는지 파악할 수 있다",
                "겨울철에 내복을 입으면 난방비를 절약할 수 있다",
                "세일하는 식품을 사지 말고 비싼 유기농 식품만 사야 한다",
                "사용하지 않는 전자제품의 플러그는 뽑아 두는 것이 좋다"
              ],
              "correctIndex": 2,
              "explanation": "Bài đọc khuyên '퇴근하는 길에 마트에 들러서 세일하는 식품을 사면 식비를 절약할 수 있습니다' (trên đường về ghé mua đồ giảm giá để tiết kiệm)."
            },
            {
              "question": "'티끌 모아 태산'이라는 속담의 의미로 가장 알맞은 것은?",
              "options": [
                "산에 올라가서 먼지를 청소해야 한다",
                "작은 것을 꾸준히 모으면 나중에 큰 것을 이룰 수 있다",
                "돈을 많이 벌려면 사업을 크게 해야 한다",
                "티끌처럼 작은 물건은 버리는 것이 낫다"
              ],
              "correctIndex": 1,
              "explanation": "'티끌 모아 태산' có nghĩa là 'tích tiểu thành đại' — gom từng hạt bụi nhỏ cũng tạo thành ngọn núi lớn."
            },
            {
              "question": "이 글에서 식비를 절약하기 위해 추천한 방법은 무엇입니까?",
              "options": [
                "하루 세끼를 모두 굶는다",
                "항상 유명 식당에서 외식을 한다",
                "퇴근길 마트 세일 식품을 사고 직접 요리해 먹는다",
                "배달 음식 쿠폰을 많이 모은다"
              ],
              "correctIndex": 2,
              "explanation": "Tác giả khuyên mua đồ siêu thị giảm giá lúc tan làm và tự nấu ăn tại nhà để giảm chi phí ăn ngoài."
            }
          ]
        },
        "writing": {
          "title": "Luyện viết: Bí quyết tiết kiệm tiền sinh hoạt của tôi (나의 생활비 절약 노하우)",
          "guide": "Viết đoạn văn ngắn khoảng 150-200 từ chia sẻ về thói quen tiết kiệm tiền điện, nước, ga, ăn uống hoặc sổ chi tiêu hằng ngày của bạn.",
          "frame": [
            "Mở bài: Giới thiệu tầm quan trọng của việc tiết kiệm trong cuộc sống du học/sinh hoạt (티끌 모아 태산).",
            "Thân bài: Nêu 2-3 thói quen cụ thể (rút phích cắm khi ra ngoài, tự nấu ăn ở nhà, ghi chép sổ chi tiêu 가계부).",
            "Kết bài: Cảm nghĩ và quyết tâm duy trì lối sống tiết kiệm, có kế hoạch (작은 것부터 실천하기)."
          ],
          "sampleAnswer": "한국에서 혼자 유학 생활을 하면서 생활비를 아끼는 것이 얼마나 중요한지 깨달았습니다. '티끌 모아 태산'이라는 말처럼 저는 작은 것부터 실천하고 있습니다. 첫째, 전기 요금을 아끼기 위해 사용하지 않는 플러그는 반드시 뽑아 두고 외출할 때 불을 꼭 끕니다. 둘째, 퇴근하는 길에 마트에 들러 세일하는 식재료를 사서 직접 요리해 먹습니다. 이렇게 하면 외식비를 크게 줄일 수 있습니다. 셋째, 매일 영수증을 모아 스마트폰 가계부에 지출을 기록합니다. 앞으로도 낭비를 줄이고 알뜰하게 생활하여 목표한 금액을 저축하도록 꾸준히 노력할 것입니다."
        }
      },

      "16": {
        id: "16",
        course: "3b",
        titleKo: "가야금이 사람 키만 해요",
        titleVi: "Đàn Gayageum to bằng người",
        topic: "심리 상태 + 모양 묘사 (Trạng thái tâm lý & Miêu tả hình dáng)",
        summary: "Học cách so sánh kích thước với N만 하다, diễn tả điều không dám nghĩ tới V-(으)ㄹ 생각도 못 하다, cấu trúc nổi tiếng -기로 유명하다 và hệ thống từ vựng về tâm lý, hình dáng.",

        grammar: [
          {
            id: "g1",
            title: "N만 하다",
            meaning: "To / bằng / cỡ như... (So sánh kích thước, mức độ)",
            explanation: "Gắn trực tiếp sau danh từ để so sánh kích thước, độ lớn, số lượng hoặc mức độ của chủ ngữ tương đương với danh từ đó. Thường dùng trong các trường hợp miêu tả trực quan kích thước sự vật hoặc sự thay đổi tầm vóc.",
            conjugation: [
              { type: "Danh từ (không phân biệt patchim)", rule: "+ 만 하다", example: "사람 키 + 만 하다 → 사람 키만 하다, 얼굴 + 만 하다 → 얼굴만 하다" },
              { type: "Dạng định ngữ bổ nghĩa danh từ", rule: "N만 한 + N", example: "주먹만 한 사과 (quả táo to bằng nắm tay), 집채만 한 파도 (ngọn sóng to bằng ngôi nhà)" },
              { type: "Dạng phủ định", rule: "N만 못하다", example: "형만 못한 아우 (em không bằng anh), 예전만 못하다 (không bằng ngày xưa)" }
            ],
            notes: "Tránh nhầm với 'N만' (chỉ, duy nhất). Cấu trúc 'N만 하다' đi liền và có '하다' đóng vai trò tính từ so sánh.",
            examples: [
              { ko: "가야금은 길이가 사람 키만 해서 연주할 때 바닥에 놓고 타요.", vi: "Đàn Gayageum có chiều dài bằng cả chiều cao người nên khi biểu diễn phải đặt xuống sàn để gảy." },
              { ko: "수박이 얼마나 큰지 어린아이 몸통만 해요.", vi: "Quả dưa hấu to đến mức bằng cả thân người một đứa trẻ con." },
              { ko: "비가 오더니 주먹만 한 우박이 하늘에서 쏟아졌어요.", vi: "Trời đổ mưa rồi những cục mưa đá to bằng nắm tay trút xuống từ bầu trời." }
            ],
            quickQuiz: {
              question: "어제 시장에서 산 사과가 정말 커서 제 (주먹) _____ 하더라고요.",
              questionVi: "Quả táo hôm qua tôi mua ở chợ to thật đấy, thấy to bằng cả nắm tay của tôi.",
              options: ["주먹만", "주먹보다", "주먹처럼", "주먹만큼"],
              correctIndex: 0,
              explanation: "Cấu trúc so sánh kích thước đi với tính từ '하다' phía sau là 'N만 하다' -> '주먹만 하더라고요'."
            }
          },
          {
            id: "g2",
            title: "V-(으)ㄹ 생각도 못 하다",
            meaning: "Thậm chí không dám nghĩ tới / Không tưởng tượng nổi sẽ...",
            explanation: "Dùng để diễn tả một việc gì đó quá khó khăn, quá bận rộn hoặc nằm ngoài khả năng, khiến người nói thậm chí không dám nghĩ tới việc thực hiện hoặc không hề lường trước được.",
            conjugation: [
              { type: "Động từ kết thúc bằng Nguyên âm hoặc 'ㄹ'", rule: "+ -ㄹ 생각도 못 하다", example: "가다 → 갈 생각도 못 하다, 살다 → 살 생각도 못 하다" },
              { type: "Động từ kết thúc bằng Phụ âm (có patchim)", rule: "+ -을 생각도 못 하다", example: "먹다 → 먹을 생각도 못 하다, 받다 → 받을 생각도 못 하다" },
              { type: "Thì quá khứ", rule: "+ -을/ㄹ 생각도 못 했다", example: "합격할 줄은 생각도 못 했어요 (không ngờ là sẽ đỗ)" }
            ],
            notes: "Thường đi kèm với các trạng từ chỉ mức độ cao như '너무 ~아서/어서', '감히' (dám).",
            examples: [
              { ko: "요즘 일이 너무 바빠서 주말에 쉴 생각도 못 해요.", vi: "Dạo này công việc quá bận nên cuối tuần thậm chí tôi còn chẳng dám nghĩ tới chuyện nghỉ ngơi." },
              { ko: "한국어 실력이 부족해서 통역을 할 생각은 꿈에도 못 했어요.", vi: "Tiếng Hàn còn non nớt nên chuyện đi dịch tôi thậm chí trong mơ cũng chẳng dám nghĩ tới." },
              { ko: "악기 연주가 이렇게 마음을 편안하게 해 줄 줄은 생각도 못 했어요.", vi: "Tôi không hề nghĩ rằng việc chơi nhạc cụ lại giúp tâm trạng thoải mái đến nhường này." }
            ],
            quickQuiz: {
              question: "비행기 표 값이 너무 비싸서 이번 연휴에는 해외여행을 (가다) _____.",
              questionVi: "Giá vé máy bay đắt quá nên kỳ nghỉ lễ lần này tôi thậm chí chẳng dám nghĩ tới việc đi du lịch nước ngoài.",
              options: ["갈 생각도 못 해요", "갈 만해요", "가기로 유명해요", "가려면 멀었어요"],
              correctIndex: 0,
              explanation: "Vì vé quá đắt nên không dám nghĩ tới việc đi, dùng '갈 생각도 못 해요'."
            }
          },
          {
            id: "g3",
            title: "A/V-기로 유명하다, N-(으)로 유명하다",
            meaning: "Nổi tiếng vì / Nổi tiếng là...",
            explanation: "Dùng để diễn tả một địa điểm, con người, sản phẩm hoặc sự vật nào đó được nhiều người biết đến rộng rãi nhờ một đặc điểm, tính chất hoặc thế mạnh nổi bật.",
            conjugation: [
              { type: "Tính từ & Động từ", rule: "+ -기로 유명하다", example: "친절하다 → 친절하기로 유명하다, 맛있다 → 맛있기로 유명하다" },
              { type: "Danh từ", rule: "Patchim + 으로 유명하다 / Không patchim + 로 유명하다", example: "관광지 → 관광지로 유명하다, 온천 → 온천으로 유명하다" }
            ],
            notes: "Nếu muốn bổ nghĩa cho danh từ phía sau, dùng dạng định ngữ: 'A/V-기로 유명한 N' (ví dụ: 야경이 아름답기로 유명한 곳).",
            examples: [
              { ko: "인사동은 전통 찻집과 한국 전통 공예품으로 유명해요.", vi: "Insadong nổi tiếng với các quán trà truyền thống và đồ thủ công mỹ nghệ Hàn Quốc." },
              { ko: "그 식당은 신선한 재료를 쓰기로 유명해서 항상 손님이 많아요.", vi: "Nhà hàng đó nổi tiếng vì dùng nguyên liệu tươi ngon nên lúc nào cũng đông khách." },
              { ko: "한국의 가야금은 소리가 맑고 부드럽기로 유명한 전통 악기예요.", vi: "Đàn Gayageum của Hàn Quốc là nhạc cụ truyền thống nổi tiếng với âm thanh trong trẻo và êm dịu." }
            ],
            quickQuiz: {
              question: "제주도는 경치가 아름답고 바람이 (많다) _____ 관광지입니다.",
              questionVi: "Đảo Jeju là điểm du lịch nổi tiếng với phong cảnh đẹp và nhiều gió.",
              options: ["많기로 유명한", "많을 생각도 못 한", "많은 만큼", "많을 만한"],
              correctIndex: 0,
              explanation: "Bổ nghĩa cho '관광지' với ý nghĩa 'nổi tiếng vì nhiều gió': '많기로 유명한'."
            }
          }
        ],

        vocabulary: [
          {
            category: "Trạng thái tâm lý & Cảm xúc (심리 상태)",
            words: [
              {
                ko: "마음이 편안해지다",
                hanja: "便安",
                en: "to feel at ease / feel peaceful",
                vi: "tâm trạng trở nên nhẹ nhõm, thư thái, bình an",
                image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80",
                examples: [
                  { ko: "조용한 클래식 음악을 들으니 복잡했던 마음이 편안해져요.", vi: "Nghe bản nhạc cổ điển êm đềm thấy cõi lòng rối bời bỗng trở nên thư thái hẳn." },
                  { ko: "숲속 길을 천천히 산책하고 나면 마음이 한결 편안해지더라고요.", vi: "Sau khi đi dạo thong thả trên con đường rừng, tôi thấy tâm trạng nhẹ nhõm hơn nhiều." }
                ]
              },
              {
                ko: "신이 나다",
                hanja: "",
                en: "to be excited / cheerful",
                vi: "hào hứng, phấn chấn, phấn khởi",
                examples: [
                  { ko: "신나는 음악에 맞춰 친구들과 다 함께 손뼉을 치며 춤을 췄어요.", vi: "Hòa cùng điệu nhạc sôi động, tôi cùng bạn bè vừa vỗ tay vừa nhảy múa." },
                  { ko: "오랜만에 가고 싶었던 콘서트에 가게 되어서 정말 신이 났어요.", vi: "Được đi xem buổi hòa nhạc hằng mong ước sau bao ngày khiến tôi vô cùng hào hứng." }
                ]
              },
              {
                ko: "가슴이 뛰다",
                hanja: "",
                en: "to have one's heart race / feel thrilled",
                vi: "tim đập rộn ràng, hồi hộp, xao xuyến",
                examples: [
                  { ko: "많은 관객 앞에서 첫 무대에 오르기 전에는 가슴이 몹시 뛰었어요.", vi: "Trước khi bước lên sân khấu trước đông đảo khán giả, tim tôi đập thình thịch liên hồi." },
                  { ko: "좋아하는 사람에게 고백을 받자 가슴이 쿵쾅쿵쾅 뛰기 시작했어요.", vi: "Được người mình thầm thương ngỏ lời yêu, trái tim tôi bắt đầu đập rộn ràng xao xuyến." }
                ]
              },
              {
                ko: "마음에 여유가 생기다",
                hanja: "餘裕",
                en: "to find peace of mind / have free time",
                vi: "tâm trí có được sự thảnh thơi, ung dung",
                examples: [
                  { ko: "바쁜 시험 기간이 끝나고 나니 비로소 마음에 여유가 좀 생겼어요.", vi: "Kỳ thi bận rộn trôi qua, cuối cùng tâm trí tôi cũng có được chút thảnh thơi." },
                  { ko: "주말에는 스마트폰을 멀리하고 마음에 여유를 가지려고 노력해요.", vi: "Vào cuối tuần, tôi cố gắng để điện thoại sang một bên để tâm hồn được thong thả, an yên." }
                ]
              },
              {
                ko: "긴장이 풀리다",
                hanja: "緊張",
                en: "to relieve tension / relax",
                vi: "giải tỏa căng thẳng, thấy thả lỏng",
                examples: [
                  { ko: "따뜻한 허브차를 마시며 심호흡을 하니 온몸의 긴장이 스르르 풀렸어요.", vi: "Uống ngụm trà thảo mộc ấm và hít thở sâu, mọi căng thẳng trong người tôi tan biến hẳn." },
                  { ko: "면접관이 친절하게 웃어 주신 덕분에 얼어붙었던 긴장이 풀렸어요.", vi: "Nhờ nụ cười thân thiện của người phỏng vấn mà nỗi căng thẳng cứng đờ của tôi đã được giải tỏa." }
                ]
              },
              {
                ko: "뿌듯하다",
                hanja: "",
                en: "to feel proud / fulfilled",
                vi: "cảm thấy tự hào, tràn đầy mãn nguyện, ấm lòng",
                examples: [
                  { ko: "밤새워 준비한 어려운 프로젝트를 성공적으로 끝내고 나니 가슴이 뿌듯해요.", vi: "Hoàn thành xuất sắc dự án khó nhằn thức trắng đêm chuẩn bị, tôi thấy lòng tràn ngập tự hào." },
                  { ko: "내가 직접 뜬 목도리를 부모님께 선물해 드리니 정말 뿌듯하더라고요.", vi: "Tự tay đan chiếc khăn len tặng bố mẹ, tôi cảm thấy trong lòng vô cùng ấm áp và mãn nguyện." }
                ]
              },
              {
                ko: "홀가분하다",
                hanja: "",
                en: "to feel unburdened / relieved",
                vi: "nhẹ nhõm, trút được gánh nặng trong lòng",
                examples: [
                  { ko: "그동안 마음을 무겁게 짓누르던 빚을 다 갚고 나니 마음이 정말 홀가분해요.", vi: "Trả hết được khoản nợ từng đè nặng trĩu tâm can bấy lâu, tôi thấy lòng nhẹ bẫng thảnh thơi." },
                  { ko: "밀렸던 숙제를 마침내 다 제출하고 홀가분한 기분으로 영화를 보러 갔어요.", vi: "Nộp xong toàn bộ bài tập tồn đọng, tôi đi xem phim với tâm trạng nhẹ nhõm vô cùng." }
                ]
              },
              {
                ko: "답답하다",
                hanja: "",
                en: "to feel frustrated / suffocated",
                vi: "ngột ngạt, bức bối, bế tắc",
                examples: [
                  { ko: "좁은 방 안에만 하루 종일 있으려니 가슴이 너무 답답해서 바람을 쐬러 나갔어요.", vi: "Ru rú suốt cả ngày trong căn phòng chật chội thấy ngột ngạt quá nên tôi ra ngoài hóng gió." },
                  { ko: "하고 싶은 말이 많은데 한국어가 서툴러서 제대로 표현하지 못하니 답답해요.", vi: "Bao điều muốn nói mà tiếng Hàn còn vụng về không diễn đạt được khiến tôi thấy bứt rứt, bế tắc." }
                ]
              }
            ]
          },
          {
            category: "Miêu tả hình dáng & Trạng thái vật thể (모양 묘사)",
            words: [
              {
                ko: "동그랗다",
                hanja: "",
                en: "to be round / spherical",
                vi: "tròn trịa, tròn xoe",
                image: "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=400&q=80",
                examples: [
                  { ko: "추석 밤하늘에 뜬 보름달처럼 동그란 얼굴이 무척 귀여워요.", vi: "Khuôn mặt tròn xoe như ánh trăng rằm đêm Trung thu trông vô cùng đáng yêu." },
                  { ko: "아이들이 잔디밭 위에 동그랗게 둘러앉아 노래를 부르고 있어요.", vi: "Lũ trẻ đang ngồi quây tròn trên bãi cỏ cùng nhau cất tiếng hát." }
                ]
              },
              {
                ko: "네모나다",
                hanja: "",
                en: "to be square / rectangular",
                vi: "vuông vắn, có hình vuông",
                examples: [
                  { ko: "선물 상자가 반듯하게 네모나서 포장지를 씌우기가 아주 편해요.", vi: "Hộp quà vuông vắn vức nên việc bọc giấy gói quà rất dễ dàng." },
                  { ko: "그 방에는 네모난 커다란 창문이 있어서 햇빛이 잘 들어와요.", vi: "Căn phòng đó có khung cửa sổ vuông lớn nên đón ánh nắng rất chan hòa." }
                ]
              },
              {
                ko: "세모나다",
                hanja: "",
                en: "to be triangular",
                vi: "hình tam giác",
                examples: [
                  { ko: "빵집에서 세모난 모양의 딸기 조각 케이크를 두 개 샀어요.", vi: "Tôi đã mua hai miếng bánh kem dâu tây hình tam giác ở tiệm bánh mì." },
                  { ko: "한국 편의점에서는 세모난 삼각김밥이 학생들에게 인기가 많아요.", vi: "Ở cửa hàng tiện lợi Hàn Quốc, món cơm nắm tam giác rất được lòng các bạn học sinh." }
                ]
              },
              {
                ko: "길쭉하다",
                hanja: "",
                en: "to be elongated / slender and long",
                vi: "thon dài, dài ngoằng",
                examples: [
                  { ko: "가야금은 몸체가 길쭉하게 생긴 아름다운 전통 악기예요.", vi: "Đàn Gayageum là một nhạc cụ truyền thống tuyệt đẹp với thân đàn thon dài." },
                  { ko: "그 채소는 모양이 길쭉하고 색깔이 아주 선명해요.", vi: "Loại rau củ đó có hình dáng thon dài và màu sắc rất tươi tắn." }
                ]
              },
              {
                ko: "뾰족하다",
                hanja: "",
                en: "to be pointed / sharp",
                vi: "nhọn hoắt, sắc nhọn",
                examples: [
                  { ko: "글씨를 또박또박 쓰기 위해 연필심을 뾰족하게 깎았어요.", vi: "Để viết chữ nắn nót rõ ràng, tôi đã gọt đầu bút chì thật nhọn." },
                  { ko: "산꼭대기의 뾰족한 바위들이 장관을 이루고 있어요.", vi: "Những tảng đá nhọn hoắt trên đỉnh núi tạo nên một cảnh tượng vô cùng hùng vĩ." }
                ]
              },
              {
                ko: "납작하다",
                hanja: "",
                en: "to be flat",
                vi: "dẹt, phẳng, bẹt",
                examples: [
                  { ko: "바닷가에서 납작한 조약돌을 주워 물수제비를 떴어요.", vi: "Tôi nhặt hòn sỏi dẹt bên bờ biển rồi lia đá tạo sóng trên mặt nước." },
                  { ko: "대구 서문시장에서 파는 납작만두는 별미로 유명해요.", vi: "Món bánh bao dẹt bán ở chợ Seomun Daegu nổi tiếng là một món đặc sản lạ miệng." }
                ]
              },
              {
                ko: "매끄럽다",
                hanja: "",
                en: "to be smooth / sleek",
                vi: "nhẵn thín, trơn mượt, láng bóng",
                examples: [
                  { ko: "악기 표면을 정성껏 다듬었더니 비단처럼 아주 매끄러워졌어요.", vi: "Bề mặt nhạc cụ được đánh bóng cẩn thận nên trở nên trơn mượt tựa như lụa." },
                  { ko: "좋은 화장품을 꾸준히 발라서 피부가 아기 피부처럼 매끄러워요.", vi: "Chăm chỉ thoa mỹ phẩm tốt nên làn da mịn màng, mướt mát như da em bé." }
                ]
              },
              {
                ko: "거칠다",
                hanja: "",
                en: "to be rough / coarse",
                vi: "thô ráp, xù xì, gồ ghề",
                examples: [
                  { ko: "평생 동안 고된 농사일을 하신 어머니의 손이 거칠어졌어요.", vi: "Đôi bàn tay của mẹ đã trở nên thô ráp sau cả đời làm lụng đồng áng vất vả." },
                  { ko: "사포로 문지르기 전의 나무판은 표면이 무척 거칠었어요.", vi: "Tấm ván gỗ trước khi đánh giấy ráp bề mặt gồ ghề và xù xì lắm." }
                ]
              },
              {
                ko: "두껍다",
                hanja: "",
                en: "to be thick",
                vi: "dày dặn (sách vở, áo ấm, ván gỗ)",
                examples: [
                  { ko: "한국의 추운 겨울을 따뜻하게 보내려면 두꺼운 패딩 코트가 필요해요.", vi: "Muốn trải qua mùa đông giá lạnh ở Hàn Quốc ấm áp thì cần có chiếc áo phao dày dặn." },
                  { ko: "이 사전은 천 페이지가 넘어서 아주 무겁고 두꺼워요.", vi: "Cuốn từ điển này dày hơn một nghìn trang nên rất nặng và dày cộp." }
                ]
              },
              {
                ko: "얇다",
                hanja: "",
                en: "to be thin",
                vi: "mỏng, mảnh mai",
                examples: [
                  { ko: "한여름에는 통풍이 잘되는 얇은 면 옷을 입는 것이 좋아요.", vi: "Vào giữa mùa hè oi ả, mặc quần áo vải cotton mỏng thoáng khí là thích nhất." },
                  { ko: "이 종이는 너무 얇아서 뒷면에 쓴 글씨가 그대로 다 비쳐요.", vi: "Tờ giấy này mỏng quá nên chữ viết mặt sau bị hằn lộ rõ mồn một." }
                ]
              }
            ]
          },
          {
            category: "Nhạc cụ truyền thống & Động từ biểu diễn (전통 악기 & 연주)",
            words: [
              {
                ko: "가야금",
                hanja: "伽倻琴",
                en: "Gayageum (Korean 12-string zither)",
                vi: "đàn Gayageum (đàn tranh truyền thống 12 dây của Hàn Quốc)",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Gayageum.jpg/440px-Gayageum.jpg",
                examples: [
                  { ko: "가야금은 한국 전통 음악에서 가장 널리 사랑받는 대표적인 현악기예요.", vi: "Gayageum là nhạc cụ dây tiêu biểu và được yêu mến rộng rãi nhất trong âm nhạc truyền thống Hàn Quốc." },
                  { ko: "맑고 은은하게 울려 퍼지는 가야금 선율이 사람들의 마음을 편안하게 해 줘요.", vi: "Giai điệu đàn Gayageum ngân vang trong trẻo và êm dịu giúp tâm hồn con người trở nên nhẹ nhõm, an yên." }
                ]
              },
              {
                ko: "거문고",
                hanja: "",
                en: "Geomungo (Korean 6-string plucked zither)",
                vi: "đàn Geomungo (đàn tranh 6 dây cổ truyền, dùng que gảy)",
                examples: [
                  { ko: "거문고 소리는 가야금에 비해 음색이 훨씬 낮고 깊으며 묵직해요.", vi: "Tiếng đàn Geomungo so với Gayageum thì trầm ấm, sâu lắng và chắc nịch hơn nhiều." },
                  { ko: "선비들은 마음을 수양하기 위해 방 안에서 거문고를 연주하곤 했어요.", vi: "Các bậc học giả xưa thường gảy đàn Geomungo trong thư phòng để tu dưỡng tâm tính." }
                ]
              },
              {
                ko: "해금",
                hanja: "奚琴",
                en: "Haegeum (Korean two-stringed vertical fiddle)",
                vi: "đàn Haegeum (đàn nhị Hàn Quốc)",
                examples: [
                  { ko: "해금은 두 줄 사이에 말총 활을 넣고 문질러서 애절한 소리를 내요.", vi: "Đàn Haegeum kéo cây vĩ lông đuôi ngựa giữa hai dây để cất lên những âm thanh da diết, nức nở." },
                  { ko: "현대 퓨전 국악에서도 해금의 독특한 음색이 아주 자주 활용돼요.", vi: "Trong âm nhạc truyền thống pha hiện đại (Fusion Gugak), âm sắc độc đáo của Haegeum được ứng dụng rất thường xuyên." }
                ]
              },
              {
                ko: "장구",
                hanja: "杖鼓",
                en: "Janggu (Korean hourglass-shaped drum)",
                vi: "trống Janggu (trống hình đồng hồ cát truyền thống)",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Janggu_drum.jpg/440px-Janggu_drum.jpg",
                examples: [
                  { ko: "흥겨운 사물놀이 공연에서 장구가 전체적인 박자와 리듬을 이끌어요.", vi: "Trong màn biểu diễn Samulnori rộn ràng, trống Janggu đóng vai trò dẫn dắt toàn bộ nhịp điệu bài nhạc." },
                  { ko: "장구는 왼쪽과 오른쪽 가죽의 두께가 달라 서로 다른 높낮이의 소리가 나요.", vi: "Trống Janggu có độ dày mặt da hai bên khác nhau nên phát ra âm sắc bổng trầm tách biệt rất thú vị." }
                ]
              },
              {
                ko: "줄을 튕기다",
                hanja: "",
                en: "to pluck / strum the strings",
                vi: "gảy dây đàn, búng dây đàn",
                examples: [
                  { ko: "손가락 끝으로 가야금 줄을 튕길 때 손끝에 전해지는 울림이 좋아요.", vi: "Khi dùng đầu ngón tay gảy dây đàn Gayageum, độ rung truyền đến đầu ngón tay cảm giác rất thích." },
                  { ko: "줄을 너무 세게 튕기면 줄이 끊어질 수 있으니 부드럽게 연주하세요.", vi: "Nếu búng dây đàn quá mạnh thì dây có thể bị đứt, nên hãy gảy một cách nhẹ nhàng thôi nhé." }
                ]
              },
              {
                ko: "악기를 타다",
                hanja: "",
                en: "to play / strum a string instrument",
                vi: "gảy đàn, chơi nhạc cụ dây (dùng riêng cho nhạc cụ dây truyền thống)",
                examples: [
                  { ko: "한복을 곱게 차려입고 가야금을 타는 연주자의 모습이 참 우아해 보여요.", vi: "Hình ảnh người nghệ sĩ diện bộ Hanbok tha thướt ngồi gảy đàn Gayageum trông thật thanh nhã." },
                  { ko: "어릴 때부터 악기를 타는 법을 배워서 연주 실력이 무척 수준급이에요.", vi: "Được học cách gảy đàn từ thuở nhỏ nên ngón đàn của bạn ấy đạt trình độ rất điêu luyện." }
                ]
              },
              {
                ko: "채로 치다",
                hanja: "",
                en: "to strike with a drumstick / mallet",
                vi: "gõ bằng dùi / que đánh trống",
                examples: [
                  { ko: "오른손에 쥔 대나무 채로 장구의 북편을 경쾌하게 쳤어요.", vi: "Tay phải cầm chiếc que tre, bạn ấy gõ rộn rã lên mặt trống Janggu." },
                  { ko: "북을 채로 힘차게 치자 심장을 울리는 웅장한 소리가 퍼져 나갔어요.", vi: "Khi chiếc dùi giáng mạnh mẽ lên mặt trống Buk, âm thanh hào sảng rung động cả con tim lan tỏa khắp nơi." }
                ]
              }
            ]
          },
          {
            category: "Hình học, Không gian & Từ vựng bài học (도형과 모양 · Ghi chú Notion)",
            words: [
              {
                ko: "정사각형",
                hanja: "正四角形",
                en: "square",
                vi: "hình vuông (hình có 4 cạnh bằng nhau và 4 góc vuông)",
                examples: [
                  { ko: "손수건을 반듯하게 접으니 예쁜 정사각형 모양이 되었어요.", vi: "Gấp chiếc khăn tay ngay ngắn lại thì thành hình vuông rất đẹp." },
                  { ko: "정사각형 모양의 타일을 바닥에 빈틈없이 깔았어요.", vi: "Những viên gạch hình vuông được lát khít khao trên mặt sàn." }
                ]
              },
              {
                ko: "직사각형",
                hanja: "直四角形",
                en: "rectangle",
                vi: "hình chữ nhật (hình có 4 góc vuông, 2 cạnh dài và 2 cạnh ngắn)",
                examples: [
                  { ko: "대부분의 스마트폰과 노트북 화면은 직사각형 모양이에요.", vi: "Hầu hết màn hình điện thoại thông minh và laptop đều có hình chữ nhật." },
                  { ko: "식탁이 긴 직사각형이라서 여러 사람이 넉넉하게 앉을 수 있어요.", vi: "Bàn ăn là hình chữ nhật dài nên nhiều người có thể ngồi thoải mái." }
                ]
              },
              {
                ko: "부등변사각형",
                hanja: "不等邊四角形",
                en: "trapezoid / irregular quadrilateral",
                vi: "hình thang / hình tứ giác cạnh không đều (부등변 = cạnh không bằng)",
                examples: [
                  { ko: "이 토지는 부등변사각형 형태라서 집을 짓기 전에 설계를 잘해야 해요.", vi: "Mảnh đất này có dạng hình thang nên cần phải thiết kế khéo léo trước khi xây nhà." },
                  { ko: "교과서에서 부등변사각형의 넓이를 구하는 공식에 대해 배웠어요.", vi: "Tôi đã học công thức tính diện tích hình tứ giác không đều trong sách giáo khoa." }
                ]
              },
              {
                ko: "평행사변형",
                hanja: "平行四邊形",
                en: "parallelogram",
                vi: "hình bình hành (hình có 2 cặp cạnh đối diện song song)",
                examples: [
                  { ko: "마주 보는 두 쌍의 변이 평행한 사각형을 평행사변형이라고 해요.", vi: "Hình tứ giác có hai cặp cạnh đối diện song song được gọi là hình bình hành." },
                  { ko: "건물의 독특한 창문들이 평행사변형 모양으로 비스듬히 배치되어 있어요.", vi: "Những ô cửa sổ độc đáo của tòa nhà được bài trí nghiêng theo hình bình hành." }
                ]
              },
              {
                ko: "마름모",
                hanja: "",
                en: "rhombus / diamond shape",
                vi: "hình thoi (hình tứ giác có 4 cạnh bằng nhau, 2 đường chéo vuông góc)",
                image: "image.png",
                examples: [
                  { ko: "한국의 전통 연은 보통 마름모 모양이나 네모 모양으로 만들어요.", vi: "Diều truyền thống của Hàn Quốc thường được làm theo hình thoi hoặc hình vuông." },
                  { ko: "스웨터에 알록달록한 마름모 무늬가 예쁘게 수놓아져 있어요.", vi: "Trên chiếc áo len có thêu hoa văn hình thoi sặc sỡ rất đẹp." }
                ]
              },
              {
                ko: "동그라미",
                hanja: "",
                en: "circle",
                vi: "hình tròn, vòng tròn (tương tự 'roundy')",
                examples: [
                  { ko: "정답이라고 생각하는 번호에 동그라미를 치세요.", vi: "Hãy khoanh tròn vào số mà bạn cho là câu trả lời đúng." },
                  { ko: "아이들이 손을 잡고 커다란 동그라미를 그리며 춤을 춰요.", vi: "Các em nhỏ nắm tay nhau tạo thành vòng tròn lớn và cùng nhảy múa." }
                ]
              },
              {
                ko: "타원형",
                hanja: "楕圓形",
                en: "oval / ellipse",
                vi: "hình bầu dục, hình elip",
                examples: [
                  { ko: "거실 벽에 걸린 타원형 거울이 방 분위기를 세련되게 만들어 줘요.", vi: "Chiếc gương hình bầu dục treo trên tường phòng khách khiến không gian thêm trang nhã." },
                  { ko: "지구는 태양 주위를 완벽한 원이 아닌 타원형 궤도로 돌고 있어요.", vi: "Trái Đất quay quanh Mặt Trời theo quỹ đạo hình elip chứ không phải hình tròn hoàn hảo." }
                ]
              },
              {
                ko: "울퉁불퉁하다",
                hanja: "",
                en: "to be rugged / bumpy / uneven",
                vi: "gồ ghề, khấp khểnh, mấp mô, khúc khuỷu",
                examples: [
                  { ko: "산길이 울퉁불퉁해서 운전할 때 속도를 줄여야 해요.", vi: "Đường núi gồ ghề khúc khuỷu nên khi lái xe phải giảm tốc độ." },
                  { ko: "울퉁불퉁한 돌길을 오래 걸었더니 발바닥이 아파요.", vi: "Đi bộ lâu trên con đường đá lởm chởm gập ghềnh khiến lòng bàn chân tôi đau nhức." }
                ]
              },
              {
                ko: "손재주가 좋다",
                hanja: "",
                en: "to have great dexterity / be handy with one's hands",
                vi: "khéo tay, tài hoa, giỏi làm đồ thủ công",
                examples: [
                  { ko: "친구는 손재주가 좋아서 무엇이든 뚝딱 잘 만들어 내요.", vi: "Bạn tôi rất khéo tay nên hễ làm gì là thoăn thoắt tạo ra ngay." },
                  { ko: "손재주가 좋은 사람들은 천 조각을 모아 아름다운 조각보를 만들어요.", vi: "Những người khéo tay thường gom các mảnh vải vụn lại để may thành tấm vải chắp vá tuyệt đẹp." }
                ]
              },
              {
                ko: "참다",
                hanja: "",
                en: "to endure / bear / withstand",
                vi: "nhẫn nại, chịu đựng, kiềm chế",
                examples: [
                  { ko: "너무 아팠지만 주사를 맞을 때 소리 내지 않고 꾹 참았어요.", vi: "Dù rất đau nhưng khi tiêm tôi đã cắn răng chịu đựng không hề kêu ca." },
                  { ko: "웃음이 터져 나오려는 것을 가까스로 참았어요.", vi: "Tôi phải cố lắm mới kìm nén được cơn cười suýt bật ra." }
                ]
              },
              {
                ko: "야경",
                hanja: "夜景",
                en: "night view / nightscape",
                vi: "cảnh đêm, quang cảnh buổi tối",
                examples: [
                  { ko: "남산 서울타워에서 내려다보는 서울의 야경은 정말 환상적이에요.", vi: "Quang cảnh đêm của Seoul nhìn từ tháp Namsan xuống thực sự đẹp huyền ảo." },
                  { ko: "야경이 아름다운 한강 다리를 건너며 산책을 즐겼어요.", vi: "Tôi tận hưởng chuyến đi dạo khi băng qua cây cầu sông Hàn rực rỡ ánh đèn đêm." }
                ]
              },
              {
                ko: "평생 함께하다",
                hanja: "平生",
                en: "to stay together for a lifetime",
                vi: "gắn bó cả đời, đi cùng nhau trọn kiếp",
                examples: [
                  { ko: "두 사람은 서로를 깊이 사랑하며 평생 함께하기로 약속했어요.", vi: "Hai người yêu thương nhau sâu sắc và hứa sẽ gắn bó bên nhau trọn cuộc đời." },
                  { ko: "어릴 때부터 키운 반려견과 평생 함께하며 소중한 추억을 쌓았어요.", vi: "Nuôi chú cún từ nhỏ và gắn bó suốt cuộc đời, tôi đã tích lũy biết bao kỷ niệm quý giá." }
                ]
              },
              {
                ko: "캠핑장",
                hanja: "",
                en: "campground / campsite",
                vi: "khu cắm trại, bãi cắm trại ngoài trời",
                examples: [
                  { ko: "주말에 가족들과 함께 공기 맑은 산속 캠핑장에 다녀왔어요.", vi: "Cuối tuần tôi cùng gia đình đi đến khu cắm trại giữa núi rừng không khí trong lành." },
                  { ko: "한탄강 캠핑장은 시설이 깨끗하고 주변 경치가 좋기로 유명해요.", vi: "Khu cắm trại sông Hantan nổi tiếng với cơ sở vật chất sạch sẽ và cảnh quan xung quanh tuyệt đẹp." }
                ]
              },
              {
                ko: "래프팅",
                hanja: "",
                en: "whitewater rafting",
                vi: "chèo xuồng / thuyền cao su vượt thác ghềnh",
                examples: [
                  { ko: "여름철에 한탄강이나 동강에서 즐기는 래프팅은 스릴이 넘쳐요.", vi: "Chèo thuyền vượt thác ở sông Hantan hay sông Dong vào mùa hè đem lại cảm giác vô cùng phấn khích." },
                  { ko: "구명조끼를 단단히 입고 친구들과 시원하게 래프팅을 즐겼어요.", vi: "Mặc áo phao cẩn thận, tôi cùng bạn bè thích thú trải nghiệm chèo thuyền vượt thác mát lạnh." }
                ]
              }
            ]
          }
        ],

        dialogues: [
          {
            shortTitle: "Listening 0 (Khởi động)",
            title: "Listening 0 · Khởi động: Kế hoạch cuối tuần & Đi cắm trại (주말 캠핑과 낚시)",
            audioText: "이번 주말에 뭐 해요? 오랜만에 가족하고 캠핑 가기로 했어요. 재미있겠네요. 요즘 날씨가 좋아서 캠핑하면 아주 좋을 거예요. 네. 그동안 일이 많아서 힘들었는데 캠핑 가서 스트레스 다 풀고 오려고요. 민수 씨는 주말에 뭐 해요? 저는 요즘 시간이 나면 낚시하러 가요. 조용하고 경치 좋은 곳에서 낚시를 하면 기분이 정말 좋아져요. 다음에 낚시하러 갈 때 따라가도 돼요? 전부터 낚시를 한번 배워 보고 싶었어요. 좋아요. 그럼 다음에 낚시할 수 있는 곳으로 캠핑을 떠나면 어때요? 그거 좋은 생각인데요.",
            lines: [
              { speaker: "남", ko: "이번 주말에 뭐 해요?", vi: "Cuối tuần này bạn làm gì?" },
              { speaker: "여", ko: "오랜만에 가족하고 캠핑 가기로 했어요.", vi: "Lâu rồi nên mình quyết định đi cắm trại với gia đình." },
              { speaker: "남", ko: "재미있겠네요. 요즘 날씨가 좋아서 캠핑하면 아주 좋을 거예요.", vi: "Nghe vui đấy. Dạo này thời tiết đẹp nên đi cắm trại sẽ rất tuyệt." },
              { speaker: "여", ko: "네. 그동안 일이 많아서 힘들었는데 캠핑 가서 스트레스 다 풀고 오려고요. 민수 씨는 주말에 뭐 해요?", vi: "Vâng. Dạo này công việc nhiều nên hơi mệt, mình muốn đi cắm trại để giải tỏa hết stress. Còn bạn Min-su cuối tuần làm gì?" },
              { speaker: "남", ko: "저는 요즘 시간이 나면 낚시하러 가요. 조용하고 경치 좋은 곳에서 낚시를 하면 기분이 정말 좋아져요.", vi: "Dạo này khi có thời gian thì tôi đi câu cá. Nếu câu cá ở nơi yên tĩnh và có cảnh đẹp thì tâm trạng sẽ rất tốt." },
              { speaker: "여", ko: "다음에 낚시하러 갈 때 따라가도 돼요? 전부터 낚시를 한번 배워 보고 싶었어요.", vi: "Lần sau bạn đi câu cá, mình đi theo được không? Mình muốn thử học câu cá từ lâu rồi." },
              { speaker: "남", ko: "좋아요. 그럼 다음에 낚시할 수 있는 곳으로 캠핑을 떠나면 어때요?", vi: "Được thôi. Vậy lần sau mình đi cắm trại ở nơi có thể câu cá thì sao?" },
              { speaker: "여", ko: "그거 좋은 생각인데요.", vi: "Ý đó hay đấy." }
            ],
            notes: [
              "V-기로 했다: Quyết định, định sẽ, hứa sẽ làm việc gì đó (thể hiện quyết tâm). Ví dụ: 출퇴근 시간에는 차가 밀리니까 조금 일찍 나가기로 해요.",
              "V + (으)려고 하다: Có ý định làm gì (dự định tương lai, chưa chắc chắn). Ví dụ: 내일부터 운동을 시작하려고 해요.",
              "(으)러 가다/오다/다니다: Đi/đến đâu để làm việc gì. Ví dụ: 백화점에 선물을 사러 가요 (Tôi đến tiệm bách hóa để mua quà)."
            ],
            vocab: [
              { ko: "낚시하다", vi: "câu cá", en: "to go fishing" },
              { ko: "낚다", vi: "câu được cá, bắt được cá", en: "to hook, catch fish" },
              { ko: "시간이 나다", vi: "có thời gian rảnh", en: "to have free time" },
              { ko: "따라가다", vi: "đi theo, cùng đi theo", en: "to follow, accompany" },
              { ko: "전부터", vi: "từ trước tới nay, bấy lâu nay", en: "for a long time, from before" },
              { ko: "떠나다", vi: "lên đường, khởi hành, rời đi", en: "to set off, leave" },
              { ko: "그거 좋은 생각인데요", vi: "Ý kiến đó hay đấy", en: "That's a good idea" },
              { ko: "스트레스를 풀다", vi: "giải tỏa căng thẳng, xả stress", en: "to relieve stress" },
              { ko: "캠핑장", vi: "khu cắm trại", en: "campsite, campground" }
            ],
            comprehension: [
              {
                question: "여자는 이번 주말에 무엇을 하기로 했습니까?",
                options: [
                  "오랜만에 가족과 함께 캠핑을 가기로 했다",
                  "혼자 조용히 낚시를 배우러 가기로 했다",
                  "회사에 출근해서 밀린 일을 하기로 했다",
                  "백화점에 선물을 사러 가기로 했다"
                ],
                correctIndex: 0,
                explanation: "Người nữ chia sẻ: '오랜만에 가족하고 캠핑 가기로 했어요.'"
              },
              {
                question: "두 사람이 다음에 함께 하기로 계획한 것은 무엇입니까?",
                options: [
                  "집에서 영화를 보기로 했다",
                  "낚시를 할 수 있는 곳으로 캠핑을 떠나기로 했다",
                  "백화점에서 쇼핑을 하기로 했다",
                  "음악 콘서트에 가기로 했다"
                ],
                correctIndex: 1,
                explanation: "Người nam đề nghị: '그럼 다음에 낚시할 수 있는 곳으로 캠핑을 떠나면 어때요?' và người nữ đồng ý '그거 좋은 생각인데요.'"
              }
            ]
          },
          {
            shortTitle: "Listening 1",
            title: "Listening 1 · Đàn Gayageum và Ali mù âm nhạc (가야금 배우기)",
            image: "image 3.png",
            audioText: "줄리앙 씨는 주말에 보통 뭐 해요? 요즘 가야금 배우러 다니는데 무척 재미있어요. 가야금요? 그게 뭐예요? 한국 전통 악기예요. 긴 네모 모양 나무판 위에 줄이 12개 있어요. 아, 본 적이 있어요. 그거 크기가 꽤 큰 것 같던데…… 네, 사람 키만 해요. 그런데 연주는 어떻게 해요? 손가락으로 줄을 누르거나 튕겨서 소리를 내요. 소리가 참 좋은데 알리 씨도 배워 볼래요? 아유, 전 음치라서 악기는 배울 생각도 못 해요.",
            lines: [
              { speaker: "알리", ko: "줄리앙 씨는 주말에 보통 뭐 해요?", vi: "Cuối tuần thì anh Julien thường làm gì?" },
              { speaker: "줄리앙", ko: "요즘 가야금 배우러 다니는데 무척 재미있어요.", vi: "Dạo này tôi đang đi học đàn gayageum, rất là thú vị." },
              { speaker: "알리", ko: "가야금요? 그게 뭐예요?", vi: "Gayageum à? Đó là gì vậy?" },
              { speaker: "줄리앙", ko: "한국 전통 악기예요. 긴 네모 모양 나무판 위에 줄이 12개 있어요.", vi: "Là nhạc cụ truyền thống của Hàn Quốc. Trên một tấm gỗ hình chữ nhật có 12 dây." },
              { speaker: "알리", ko: "아, 본 적이 있어요. 그거 크기가 꽤 큰 것 같던데……", vi: "À, tôi đã từng thấy rồi. Cái đó có vẻ khá to nhỉ…" },
              { speaker: "줄리앙", ko: "네, 사람 키만 해요.", vi: "Vâng, cao gần bằng người." },
              { speaker: "알리", ko: "그런데 연주는 어떻게 해요?", vi: "Nhưng chơi như thế nào?" },
              { speaker: "줄리앙", ko: "손가락으로 줄을 누르거나 튕겨서 소리를 내요. 소리가 참 좋은데 알리 씨도 배워 볼래요?", vi: "Dùng ngón tay nhấn hoặc gảy dây để tạo ra âm thanh. Âm thanh rất hay, Ali cũng thử học không?" },
              { speaker: "알리", ko: "아유, 전 음치라서 악기는 배울 생각도 못 해요.", vi: "Ôi, tôi bị mù nhạc nên đến việc học nhạc cụ cũng không dám nghĩ tới." }
            ],
            notes: [
              "N만 하다: So sánh kích thước hoặc mức độ bằng với danh từ. Ví dụ: '사람 키만 해요' (to/cao gần bằng cả chiều cao người).",
              "V-(으)ㄹ 생각도 못 하다: Thậm chí không dám nghĩ tới. Ví dụ: '음치라서 악기는 배울 생각도 못 해요' (Vì mù nhạc nên đến việc học nhạc cụ cũng không dám nghĩ tới)."
            ],
            vocab: [
              { ko: "가야금", vi: "đàn Gayageum (đàn tranh 12 dây truyền thống)", en: "gayageum (Korean 12-string zither)" },
              { ko: "네모 모양", vi: "hình chữ nhật / hình tứ giác", en: "rectangular shape" },
              { ko: "나무판", vi: "tấm ván gỗ", en: "wooden board" },
              { ko: "크기", vi: "kích thước, cỡ", en: "size" },
              { ko: "사람 키만 하다", vi: "to/cao bằng người", en: "as tall as a person" },
              { ko: "연주하다", vi: "biểu diễn nhạc cụ", en: "to perform, play instrument" },
              { ko: "누르다", vi: "nhấn, ấn ngón tay", en: "to press" },
              { ko: "튕기다", vi: "gảy, búng dây đàn", en: "to pluck, flick string" },
              { ko: "음치", vi: "người mù âm nhạc, hát lệch tông", en: "tone-deaf person" },
              { ko: "배우러 다니다", vi: "đi học thường xuyên", en: "to attend classes" },
              { ko: "무척", vi: "vô cùng, rất", en: "very, extremely" }
            ],
            comprehension: [
              {
                question: "가야금의 모양과 크기에 대한 설명으로 맞는 것은 무엇입니까?",
                options: [
                  "긴 네모 모양 나무판 위에 줄이 12개 있고 사람 키만 하다",
                  "둥근 플라스틱 판 위에 줄이 6개 있고 손바닥만 하다",
                  "세모난 쇠판 위에 줄이 20개 있고 방 전체만 하다",
                  "작고 납작해서 주머니에 넣고 다닐 수 있다"
                ],
                correctIndex: 0,
                explanation: "Julien nói: '긴 네모 모양 나무판 위에 줄이 12개 있어요... 사람 키만 해요.'"
              },
              {
                question: "알리 씨가 가야금을 배울 생각도 못 하는 이유는 무엇입니까?",
                options: [
                  "시간이 없어서",
                  "음치라서",
                  "손가락이 아파서",
                  "가야금이 너무 비싸서"
                ],
                correctIndex: 1,
                explanation: "Ali bảo: '아유, 전 음치라서 악기는 배울 생각도 못 해요.'"
              }
            ]
          },
          {
            shortTitle: "Listening 2",
            title: "Listening 2 · Leo núi Naejangsan & Cắm trại sông Hantan (내장산 등산과 캠핑)",
            image: "Screenshot_2026-05-03_210240.png",
            audioText: "이번 연휴에 내장산으로 등산 갈까? 내장산은 처음 듣는데 서울 근처야? 아니, 전라도에 있는데 단풍이 아름답기로 유명해. 등산도 좋지만 캠핑은 어때? 난 캠핑 생각만 해도 마음이 설레. 캠핑은 왠지 힘들 것 같아. 잠자리도 불편하고 준비할 것도 많잖아. 그래도 자연 속에서 하룻밤을 보내면 마음이 얼마나 편안해지는데…. 고향에서나 여행할 때마다 텐트를 차에 싣고 다녔어. 너 진짜 캠핑 좋아하는구나. 캠핑장은 좀 알아봤어? 당연하지. 한탄강 캠핑장이 좋다고 들었어. 래프팅도 정말 해 볼 만하대.",
            lines: [
              { speaker: "정우", ko: "이번 연휴에 내장산으로 등산 갈까?", vi: "Dịp nghỉ này đi leo núi Naejangsan nhé?" },
              { speaker: "스티븐", ko: "내장산은 처음 듣는데 서울 근처야?", vi: "Naejangsan à? Tôi chưa nghe bao giờ, gần Seoul không?" },
              { speaker: "정우", ko: "아니, 전라도에 있는데 단풍이 아름답기로 유명해.", vi: "Không, ở Jeolla, nổi tiếng vì lá đỏ rất đẹp." },
              { speaker: "스티븐", ko: "등산도 좋지만 캠핑은 어때? 난 캠핑 생각만 해도 마음이 설레.", vi: "Leo núi cũng tốt nhưng đi cắm trại thì sao? Chỉ cần nghĩ đến camping thôi là tôi đã thấy háo hức rồi." },
              { speaker: "정우", ko: "캠핑은 왠지 힘들 것 같아. 잠자리도 불편하고 준비할 것도 많잖아.", vi: "Cắm trại có vẻ hơi vất vả. Chỗ ngủ cũng bất tiện, mà còn phải chuẩn bị nhiều thứ nữa." },
              { speaker: "스티븐", ko: "그래도 자연 속에서 하룻밤을 보내면 마음이 얼마나 편안해지는데…. 고향에서나 여행할 때마다 텐트를 차에 싣고 다녔어.", vi: "Nhưng nếu ở trong thiên nhiên một đêm thì tâm trạng sẽ thoải mái biết bao…. Ở quê hay mỗi lần đi du lịch tôi đều chở lều theo xe." },
              { speaker: "정우", ko: "너 진짜 캠핑 좋아하는구나. 캠핑장은 좀 알아봤어?", vi: "Cậu đúng là thích camping thật đấy. Đã tìm hiểu khu cắm trại chưa?" },
              { speaker: "스티븐", ko: "당연하지. 한탄강 캠핑장이 좋다고 들었어. 래프팅도 정말 해 볼 만하대.", vi: "Tất nhiên rồi. Tôi nghe nói khu cắm trại sông Hantan rất tốt. Người ta nói rằng chèo thuyền vượt thác cũng rất đáng để thử." }
            ],
            notes: [
              "A/V-기로 유명하다: Nổi tiếng vì một đặc điểm nào đó. Ví dụ: '단풍이 아름답기로 유명해' (nổi tiếng vì lá phong mùa thu rất đẹp).",
              "~생각만 해도: Chỉ nghĩ đến thôi cũng... Ví dụ: '난 캠핑 생각만 해도 마음이 설레' (Tôi chỉ cần nghĩ đến cắm trại thôi là lòng đã rộn ràng).",
              "~구나 / ~군요: Cảm thán khi nhận ra điều gì mới. Ví dụ: '너 진짜 캠핑 좋아하는구나!' (Hóa ra cậu thích cắm trại thật đấy nhỉ!), '한국말을 잘하는군요!'",
              "V-(으)ㄹ 만하다: Đáng làm việc gì đó. Ví dụ: '래프팅도 정말 해 볼 만하대' (Nghe nói chèo thuyền vượt thác rất đáng thử)."
            ],
            vocab: [
              { ko: "연휴", vi: "kỳ nghỉ dài ngày liên tiếp", en: "long weekend, consecutive holidays" },
              { ko: "내장산", vi: "núi Naejangsan (nổi tiếng lá đỏ ở Jeolla)", en: "Naejangsan mountain" },
              { ko: "단풍", vi: "lá phong đỏ, lá mùa thu", en: "autumn leaves, fall foliage" },
              { ko: "마음이 설레다", vi: "lòng rạo rực, xao xuyến, háo hức", en: "heart flutters with excitement" },
              { ko: "왠지", vi: "không hiểu sao, có vẻ như", en: "somehow, for some reason" },
              { ko: "잠자리", vi: "chỗ ngủ qua đêm", en: "sleeping place, bed" },
              { ko: "불편하다", vi: "bất tiện, khó chịu", en: "uncomfortable, inconvenient" },
              { ko: "하룻밤을 보내다", vi: "trải qua một đêm", en: "to spend a night" },
              { ko: "텐트를 차에 싣다", vi: "chất lều lên ô tô", en: "to load tent in car" },
              { ko: "한탄강 캠핑장", vi: "khu cắm trại sông Hantan", en: "Hantan River campground" },
              { ko: "래프팅", vi: "chèo xuồng vượt ghềnh thác", en: "whitewater rafting" },
              { ko: "당연하지", vi: "đương nhiên rồi", en: "of course, naturally" },
              { ko: "빙어 낚시", vi: "câu cá băng (ở Gangwon-do)", en: "ice fishing (smelt)" },
              { ko: "스킨스쿠버", vi: "lặn biển (ở Jeju)", en: "scuba diving" },
              { ko: "수상스키", vi: "lướt ván nước (ở hồ Cheongpyeong, sông Hàn)", en: "waterskiing" }
            ],
            comprehension: [
              {
                question: "정우가 처음에 가자고 제안한 내장산의 특징은 무엇입니까?",
                options: [
                  "단풍이 아름답기로 유명하다",
                  "바다가 가깝기로 유명하다",
                  "스킨스쿠버를 할 수 있다",
                  "서울 한가운데에 위치해 있다"
                ],
                correctIndex: 0,
                explanation: "Jungwoo nói: '전라도에 있는데 단풍이 아름답기로 유명해.'"
              },
              {
                question: "스티븐이 추천한 한탄강 캠핑장에서 해 볼 만한 활동은 무엇입니까?",
                options: [
                  "래프팅",
                  "빙어 낚시",
                  "스킨스쿠버",
                  "수상스키"
                ],
                correctIndex: 0,
                explanation: "Steven nói: '한탄강 캠핑장이 좋다고 들었어. 래프팅도 정말 해 볼 만하대.'"
              }
            ]
          },
          {
            shortTitle: "Listening 3",
            title: "Listening 3 · Quên ổ cứng ngoài ở nhà (외장 하드 디스크 찾기)",
            image: "image 5.png",
            audioText: "여보세요. 엄마, 지금 어디 계세요? 집이세요? 응, 집인데. 엄마, 저 좀 도와주세요. 시간이 없어서 그래요. 왜? 뭐 두고 갔니? 엄마, 어떻게 아셨어요? 아이고, 내가 왜 몰라. 네가 원래 깜빡 잘 잊어버리기로 유명하잖니? 네, 보고서를 깜빡 잊고 집에 두고 왔어요. 오늘까지 내야 하는데…… 그래? 어떡하니? 내가 갖다 줄까? 아니요, 외장 하드 디스크를 안 가져 왔으니까 우선 하드 디스크 좀 찾아 봐 주세요. 제 방 책상 위에 있을 거예요. 하드 디스크? 컴퓨터 말이니? 그게 아니고요. 엄마, 책상 위 노트북 옆에 긴 네모 모양의 물건이 하나 있을 거예요. 색깔은 까만색이고 크기는 휴대폰만 한데 휴대폰보다는 좀 두꺼워요. 짧은 전선이 달려 있고요. 까맣고 휴대폰만 한 물건이라고 했지? 그래, 여기 있구나. 디스크라고 해서 둥근 모양인 줄 알았더니 사각형이네. 이걸 어떻게 할까? 엄마, 거기에 있는 파일 하나만 이메일로 보내 주세요. 파일? 얘, 내가 파일은 한 번도 안 보내 봤는데…… 어떻게 하는 거니? 아! 할 수 없네요. 그냥 두세요. 제가 갈게요.",
            lines: [
              { speaker: "아들", ko: "여보세요. 엄마, 지금 어디 계세요? 집이세요?", vi: "Alo. Mẹ ơi, mẹ đang ở đâu? Ở nhà không ạ?" },
              { speaker: "어머니", ko: "응, 집인데.", vi: "Ừ, mẹ đang ở nhà." },
              { speaker: "아들", ko: "엄마, 저 좀 도와주세요. 시간이 없어서 그래요.", vi: "Mẹ ơi, giúp con với. Con không có thời gian." },
              { speaker: "어머니", ko: "왜? 뭐 두고 갔니?", vi: "Sao vậy? Con để quên gì à?" },
              { speaker: "아들", ko: "엄마, 어떻게 아셨어요?", vi: "Mẹ, sao mẹ biết vậy?" },
              { speaker: "어머니", ko: "아이고, 내가 왜 몰라. 네가 원래 깜빡 잘 잊어버리기로 유명하잖니?", vi: "Trời ơi, sao mẹ không biết. Con vốn nổi tiếng hay đãng trí hay quên mà." },
              { speaker: "아들", ko: "네, 보고서를 깜빡 잊고 집에 두고 왔어요. 오늘까지 내야 하는데……", vi: "Dạ, con quên báo cáo và để ở nhà. Hôm nay phải nộp rồi…" },
              { speaker: "어머니", ko: "그래? 어떡하니? 내가 갖다 줄까?", vi: "Vậy à? Làm sao đây? Mẹ mang cho con nhé?" },
              { speaker: "아들", ko: "아니요, 외장 하드 디스크를 안 가져 왔으니까 우선 하드 디스크 좀 찾아 봐 주세요. 제 방 책상 위에 있을 거예요.", vi: "Không ạ, con không mang ổ cứng ngoài. Mẹ tìm giúp con cái ổ cứng trước nhé. Nó ở trên bàn trong phòng con." },
              { speaker: "어머니", ko: "하드 디스크? 컴퓨터 말이니?", vi: "Ổ cứng à? Máy tính hả con?" },
              { speaker: "아들", ko: "그게 아니고요. 엄마, 책상 위 노트북 옆에 긴 네모 모양의 물건이 하나 있을 거예요. 색깔은 까만색이고 크기는 휴대폰만 한데 휴대폰보다는 좀 두꺼워요. 짧은 전선이 달려 있고요.", vi: "Không phải ạ. Trên bàn cạnh laptop có một vật hình chữ nhật dài. Màu đen, cỡ bằng điện thoại nhưng dày hơn điện thoại một chút. Có một đoạn dây ngắn gắn kèm." },
              { speaker: "어머니", ko: "까맣고 휴대폰만 한 물건이라고 했지? 그래, 여기 있구나. 디스크라고 해서 둥근 모양인 줄 알았더니 사각형이네. 이걸 어떻게 할까?", vi: "Vật màu đen cỡ điện thoại đúng không? Ừ, thấy ở đây rồi. Tưởng “đĩa” là hình tròn, hóa ra là hình chữ nhật. Giờ làm gì với cái này?" },
              { speaker: "아들", ko: "엄마, 거기에 있는 파일 하나만 이메일로 보내 주세요.", vi: "Mẹ gửi giúp con một file trong đó qua email nhé." },
              { speaker: "어머니", ko: "파일? 얘, 내가 파일은 한 번도 안 보내 봤는데…… 어떻게 하는 거니?", vi: "File à? Mẹ chưa gửi file bao giờ… làm sao đây con?" },
              { speaker: "아들", ko: "아! 할 수 없네요. 그냥 두세요. 제가 갈게요.", vi: "À! Không còn cách nào khác rồi. Mẹ cứ để đó đi, con tự chạy về lấy." }
            ],
            notes: [
              "N만 하다: So sánh kích thước cỡ như. Ví dụ: '크기는 휴대폰만 한데' (kích thước to cỡ bằng chiếc điện thoại).",
              "-기로 유명하다: Nổi tiếng với thói quen/tính cách. Ví dụ: '네가 원래 깜빡 잘 잊어버리기로 유명하잖니?' (Con vốn nổi tiếng hay quên khuấy mà).",
              "-았/었더니: Tưởng là... làm gì thì hóa ra. Ví dụ: '디스크라고 해서 둥근 모양인 줄 알았더니 사각형이네' (Tưởng đĩa là hình tròn hóa ra lại là hình chữ nhật)."
            ],
            vocab: [
              { ko: "외장 하드 디스크", vi: "ổ cứng di động gắn ngoài", en: "external hard drive" },
              { ko: "두고 오다 / 두고 가다", vi: "để quên ở đâu", en: "to leave behind" },
              { ko: "깜빡 잊어버리다", vi: "quên khuấy mất, lơ đễnh quên", en: "to completely forget, slip one's mind" },
              { ko: "내다", vi: "nộp (báo cáo, bài tập)", en: "to submit, hand in" },
              { ko: "갖다 주다", vi: "mang đến cho", en: "to bring and give" },
              { ko: "긴 네모 모양", vi: "hình chữ nhật dài", en: "long rectangular shape" },
              { ko: "까만색", vi: "màu đen", en: "black color" },
              { ko: "두껍다", vi: "dày dặn", en: "thick" },
              { ko: "전선", vi: "dây điện, dây cáp nối", en: "cable, wire" },
              { ko: "달려 있다", vi: "được gắn kèm theo", en: "to be attached, hung" },
              { ko: "둥근 모양", vi: "hình tròn", en: "round shape" },
              { ko: "사각형", vi: "hình chữ nhật, tứ giác", en: "quadrangle, rectangle" },
              { ko: "파일", vi: "tệp tin, file", en: "file" },
              { ko: "이메일로 보내다", vi: "gửi qua email", en: "to send via email" },
              { ko: "그냥 두다", vi: "cứ để nguyên như vậy", en: "to leave it as it is" }
            ],
            comprehension: [
              {
                question: "아들이 찾는 외장 하드 디스크의 생김새는 어떻습니까?",
                options: [
                  "까만색이고 휴대폰만 한 긴 네모 모양이며 전선이 달려 있다",
                  "하얗고 동전만 한 둥근 모양이다",
                  "빨간색이고 책처럼 크고 얇은 네모 모양이다",
                  "노트북 안에 내장되어 있는 부품이다"
                ],
                correctIndex: 0,
                explanation: "Người con miêu tả: '책상 위 노트북 옆에 긴 네모 모양... 색깔은 까만색이고 크기는 휴대폰만 한데... 짧은 전선이 달려 있고요.'"
              },
              {
                question: "대화의 마지막에 아들이 집으로 직접 가겠다고 한 이유는 무엇입니까?",
                options: [
                  "어머니가 파일을 이메일로 보내 본 적이 없어서",
                  "어머니가 집에 안 계셔서",
                  "하드 디스크가 고장 났다고 해서",
                  "휴대폰 배터리가 다 닳아서"
                ],
                correctIndex: 0,
                explanation: "Mẹ nói: '내가 파일은 한 번도 안 보내 봤는데…… 어떻게 하는 거니?' nên người con bảo: '할 수 없네요. 그냥 두세요. 제가 갈게요.'"
              }
            ]
          },
          {
            shortTitle: "Listening 4",
            title: "Listening 4 · Trò chơi thả diều truyền thống (연 만들기와 연날리기)",
            image: "image 6.png",
            audioText: "오늘은 연을 만들어 보겠어요. 한국에서 연을 만들어 본 적이 있어요? 아니요. 하지만 한강공원에서 아이들이 연날리기 하는 걸 본 적이 있어요. 연이 마름모 모양이고 꼬리가 길던데요? 한국의 연은 다 그렇게 생겼나요? 그렇지 않아요. 세모, 네모, 마름모 등 여러 가지 모양이 있어요. 오늘은 이 연을 만들어 봐요. 이건 네모 모양이네요. 그래요. 이제 만들어 볼까요? 먼저 종이 가운데 동그랗게 구멍을 내세요. 연에 구멍을 만들어 주면 연이 잘 날거든요. 구멍은 얼마나 크게 만들어야 해요? 이 음악 CD만 하게 만들면 돼요. CD를 줄 테니까 종이 위에 놓고 동그라미를 그린 후에 자르세요. 이렇게 하면 돼요? 네, 좋아요. 이제 뒤쪽에 대나무를 붙이고 실을 묶으면 돼요. 어서 날려 보고 싶어요. 그럼 나가서 한번 날려 봐요. 누가 연날리기를 잘하는지 볼까요? 제가 이길걸요. 제가 고향에서 연날리기 잘하기로 유명했거든요.",
            lines: [
              { speaker: "선생님", ko: "오늘은 연을 만들어 보겠어요. 한국에서 연을 만들어 본 적이 있어요?", vi: "Hôm nay chúng ta sẽ làm diều. Bạn đã từng làm diều ở Hàn Quốc chưa?" },
              { speaker: "학생", ko: "아니요. 하지만 한강공원에서 아이들이 연날리기 하는 걸 본 적이 있어요. 연이 마름모 모양이고 꼬리가 길던데요? 한국의 연은 다 그렇게 생겼나요?", vi: "Chưa ạ. Nhưng em đã từng thấy các bạn nhỏ thả diều ở công viên sông Hàn. Diều có hình thoi và có chiếc đuôi rất dài. Diều ở Hàn Quốc đều có hình như vậy phải không ạ?" },
              { speaker: "선생님", ko: "그렇지 않아요. 세모, 네모, 마름모 등 여러 가지 모양이 있어요. 오늘은 이 연을 만들어 봐요.", vi: "Không phải đâu. Có nhiều hình dạng khác nhau như hình tam giác, hình vuông, hình thoi... Hôm nay chúng ta sẽ làm chiếc diều này." },
              { speaker: "학생", ko: "이건 네모 모양이네요.", vi: "Chiếc này có hình vuông nhỉ." },
              { speaker: "선생님", ko: "그래요. 이제 만들어 볼까요? 먼저 종이 가운데 동그랗게 구멍을 내세요. 연에 구멍을 만들어 주면 연이 잘 날거든요.", vi: "Đúng rồi. Bây giờ chúng ta bắt đầu làm nhé. Trước tiên hãy khoét một lỗ hình tròn ở giữa tờ giấy. Nếu làm một cái lỗ trên diều thì diều sẽ bay tốt hơn." },
              { speaker: "학생", ko: "구멍은 얼마나 크게 만들어야 해요?", vi: "Em phải làm cái lỗ to cỡ nào ạ?" },
              { speaker: "선생님", ko: "이 음악 CD만 하게 만들면 돼요. CD를 줄 테니까 종이 위에 놓고 동그라미를 그린 후에 자르세요.", vi: "Chỉ cần làm bằng kích thước của chiếc đĩa CD ca nhạc này là được. Cô sẽ đưa em chiếc CD, em đặt nó lên tờ giấy, vẽ theo hình tròn rồi cắt ra nhé." },
              { speaker: "학생", ko: "이렇게 하면 돼요?", vi: "Làm như thế này được chưa ạ?" },
              { speaker: "선생님", ko: "네, 좋아요. 이제 뒤쪽에 대나무를 붙이고 실을 묶으면 돼요.", vi: "Được rồi, tốt lắm. Bây giờ chỉ cần gắn thanh tre vào mặt sau và buộc dây là xong." },
              { speaker: "학생", ko: "어서 날려 보고 싶어요.", vi: "Em muốn thử thả ngay quá." },
              { speaker: "선생님", ko: "그럼 나가서 한번 날려 봐요. 누가 연날리기를 잘하는지 볼까요?", vi: "Vậy chúng ta ra ngoài thả thử nhé. Xem ai là người thả diều giỏi hơn nào." },
              { speaker: "학생", ko: "제가 이길걸요. 제가 고향에서 연날리기 잘하기로 유명했거든요.", vi: "Chắc chắn em sẽ thắng thôi. Vì hồi ở quê em nổi tiếng là thả diều rất giỏi mà." }
            ],
            notes: [
              "N만 하게 만들다: Tạo ra kích thước bằng với danh từ. Ví dụ: '이 음악 CD만 하게 만들면 돼요' (Chỉ cần làm to bằng chiếc đĩa CD này là được).",
              "-기로 유명했다: Từng nổi tiếng vì làm việc gì đó rất cừ. Ví dụ: '제가 고향에서 연날리기 잘하기로 유명했거든요.'",
              "-(으)ㄹ걸요: Dự đoán tự tin hoặc dự liệu chắc chắn. Ví dụ: '제가 이길걸요' (Chắc em sẽ thắng thôi mà)."
            ],
            vocab: [
              { ko: "연", vi: "con diều", en: "kite" },
              { ko: "날리다", vi: "thả bay, cho bay lên", en: "to fly, make fly" },
              { ko: "연날리기", vi: "trò chơi thả diều", en: "kite flying" },
              { ko: "마름모", vi: "hình thoi", en: "rhombus, diamond shape" },
              { ko: "꼬리가 길다", vi: "đuôi dài", en: "long tail" },
              { ko: "세모", vi: "hình tam giác", en: "triangle" },
              { ko: "네모", vi: "hình vuông, hình tứ giác", en: "square, quadrangle" },
              { ko: "가운데", vi: "ở giữa, trung tâm", en: "middle, center" },
              { ko: "구멍을 내다", vi: "khoét lỗ, đục lỗ", en: "to make a hole" },
              { ko: "잘 날다", vi: "bay lượn tốt", en: "to fly well" },
              { ko: "음악 CD", vi: "đĩa CD ca nhạc", en: "music CD" },
              { ko: "동그라미", vi: "hình tròn", en: "circle" },
              { ko: "자르다", vi: "cắt bằng kéo", en: "to cut" },
              { ko: "대나무", vi: "thanh tre, cây tre", en: "bamboo stick" },
              { ko: "실을 묶다", vi: "buộc dây chỉ", en: "to tie thread" },
              { ko: "어서", vi: "mau mau, nhanh chóng", en: "promptly, quickly" },
              { ko: "이길걸요", vi: "chắc chắn sẽ thắng", en: "will probably win" }
            ],
            comprehension: [
              {
                question: "연 가운데에 동그랗게 구멍을 뚫는 이유는 무엇입니까?",
                options: [
                  "연이 바람을 타고 잘 날기 위해서",
                  "반대쪽을 내다보기 위해서",
                  "연의 무게를 가볍게 줄이기 위해서",
                  "종이 재료를 아끼기 위해서"
                ],
                correctIndex: 0,
                explanation: "Giáo viên nói: '연에 구멍을 만들어 주면 연이 잘 날거든요.'"
              },
              {
                question: "선생님은 종이에 뚫을 구멍 크기를 어떻게 하라고 했습니까?",
                options: [
                  "음악 CD 크기만 하게",
                  "사과 크기만 하게",
                  "축구공 크기만 하게",
                  "휴대폰 크기만 하게"
                ],
                correctIndex: 0,
                explanation: "Giáo viên hướng dẫn: '이 음악 CD만 하게 만들면 돼요.'"
              }
            ]
          }
        ],

        speaking: {
          title: "Nói về Cảm xúc và Một món đồ đặc biệt của bạn",
          guide: "Thực hành trả lời 3 câu hỏi dưới đây trong 1-2 phút. Hãy sử dụng mẫu so sánh 'N만 하다', biểu hiện tâm lý '마음이 편안해지다 / 신이 나다' và cấu trúc 'V-(으)ㄹ 생각도 못 하다'.",
          prompts: [
            "1. 스트레스를 받거나 마음이 복잡할 때 당신은 주로 무엇을 합니까? (Khi bị căng thẳng hoặc lòng dạ rối bời, bạn thường làm gì?)",
            "2. 악기 연주나 취미 활동을 배울 때 처음에는 어땠습니까? (Khi mới học chơi nhạc cụ hay một thú vui mới, ban đầu bạn cảm thấy thế nào?)",
            "3. 당신이 아끼는 특별한 물건의 모양과 크기는 어떻습니까? (Món đồ đặc biệt bạn yêu thích có hình dáng và kích thước ra sao?)"
          ],
          sampleAnswer: "저는 스트레스를 받거나 마음이 답답할 때 조용한 음악을 들으며 차를 마십니다. 따뜻한 차를 마시면 긴장이 풀리고 마음이 편안해지더라고요. 예전에는 바쁜 일상 때문에 취미 생활을 할 생각도 못 했는데, 최근에는 작은 화분을 하나 키우기 시작했어요. 제 손바닥만 한 동그란 화분인데, 매일 물을 주며 초록 잎을 바라보고 있으면 마음속에 여유가 생기고 기분이 아주 뿌듯해집니다."
        },

        reading: {
          title: "Đọc hiểu: Công viên sông Hàn & Nghệ thuật Jogakbo truyền thống (한강공원과 조각보)",
          passageHtml: `
            <div style="margin-bottom:24px;">
              <h3 style="color:#17523d; font-size:1.15rem; margin-bottom:10px;">1. 한강공원: 도심 속 야외 활동의 천국</h3>
              <p style="margin-bottom:12px; line-height:1.8;">
                서울 시민의 산책 장소로 <b>유명한</b> 한강공원이 <b>야외 활동의 천국</b>이라는 사실을 아는 사람은 많지 않다. 도시에서는 <b>생각도 못 했던</b> 활동들을 한강에서는 즐길 수 있다. 서울시는 이번 봄에 한강공원에서 즐길 수 있는 특별한 활동을 <b>추천하고 있다</b>.
              </p>
              <div style="background:#f8faf9; border-left:3px solid var(--primary); padding:10px 14px; border-radius:6px; font-size:0.9rem; margin-bottom:16px;">
                <b>Từ vựng nổi bật:</b> 야외 (ngoài trời), 천국 (thiên đường), 추천하다 (giới thiệu, đề xuất), 뚝섬 (Ttukseom), 인공 암벽장 (tường leo núi nhân tạo), 성수기/비수기 (mùa cao điểm/thấp điểm), 광나루 (Gwangnaru), 레일 바이크 (xe đạp đường ray), 만 6세 미만 (dưới 6 tuổi).
              </div>
            </div>

            <div style="margin-bottom:20px;">
              <h3 style="color:#17523d; font-size:1.15rem; margin-bottom:10px;">2. 조각보: 알록달록 한국의 전통 예술품</h3>
              <div style="text-align:center; margin-bottom:14px;">
                <img src="image%207.png" style="max-width:100%; max-height:260px; border-radius:10px; border:1px solid #d1d5db;" alt="조각보">
              </div>
              <p style="margin-bottom:12px; line-height:1.8;">
                조각보는 <b>주로</b> 물건을 <b>싸</b>거나 <b>선물을 포장</b>할 때 <b>썼지만</b>, 음식을 <b>덮어 두</b>거나 창문에 걸어 <b>햇빛을 가리</b>는 등 다양하게 사용되었습니다. 조각보는 물건의 모양이나 크기에 <b>관계없이</b> 쓸 수 있고 보관도 쉽다는 장점이 있습니다.
              </p>
              <p style="margin-bottom:12px; line-height:1.8;">
                천 <b>조각을 이</b>어서 예쁜 조각보를 만들었습니다. 옷을 만들고 남은 천을 사용했기 때문에 자연스럽게 <b>세모, 네모, 마름모</b> 무늬가 만들어졌습니다. 그 아름다운 색깔과 모양 때문에 조각보는 현재까지도 <b>뛰어난</b> 예술품으로 사랑받고 있습니다.
              </p>
              <div style="background:#f8faf9; border-left:3px solid var(--primary); padding:10px 14px; border-radius:6px; font-size:0.9rem;">
                <b>Từ vựng nổi bật:</b> 싸다/포장하다 (gói, bọc quà), 덮어 두다 (đậy, phủ lên), 햇빛을 가리다 (che ánh nắng), 관계없이 (bất kể, không phụ thuộc vào), 천 조각 (mảnh vải), 잇다 (nối ghép), 세모/네모/마름모 무늬 (họa tiết tam giác, vuông, thoi), 뛰어난 예술품 (tác phẩm nghệ thuật xuất sắc).
              </div>
            </div>
          `,
          questions: [
            {
              question: "한강공원에 대한 설명으로 본문의 내용과 맞는 것은 무엇입니까?",
              options: [
                "도심에서는 생각도 못 했던 다양한 야외 활동을 즐길 수 있는 천국이다.",
                "실내 운동 시설만 있어서 겨울철에만 인기가 많다.",
                "만 6세 미만의 어린이는 입장할 수 없다.",
                "조각보를 만드는 공예 교실만 열리고 있다."
              ],
              correctIndex: 0,
              explanation: "Bài đọc nêu: '한강공원이 야외 활동의 천국이라는 사실... 도시에서는 생각도 못 했던 활동들을 한강에서는 즐길 수 있다.'"
            },
            {
              question: "조각보에 대한 설명으로 알맞지 않은 것은 무엇입니까?",
              options: [
                "비싼 새 비단만을 특별히 주문해서 네모 반듯하게만 만든다.",
                "물건을 싸거나 음식을 덮어 두고, 창문에 걸어 햇빛을 가리는 데 썼다.",
                "옷을 만들고 남은 천 조각들을 이어서 세모, 네모, 마름모 무늬가 자연스럽게 생겼다.",
                "물건의 모양이나 크기에 관계없이 쓸 수 있고 보관이 쉽다."
              ],
              correctIndex: 0,
              explanation: "조각보는 옷을 만들고 남은 천 조각을 이어서 만든 알뜰한 전통 공예품이며, 새 비단만을 특별 주문한 것이 아닙니다."
            }
          ]
        },

        writing: {
          title: "Viết đoạn văn: Món đồ giúp tôi thư thái tâm hồn (나의 힐링 아이템)",
          guide: "Hãy viết 5-6 câu tiếng Hàn miêu tả về một món đồ yêu thích hoặc một nhạc cụ giúp bạn cảm thấy thư giãn, giải tỏa căng thẳng. Sử dụng cấu trúc N만 하다, 모양 묘사 형용사, và -더라고요.",
          frame: [
            "제가 마음이 답답하거나 피곤할 때 즐겨 찾는 것은 ___입니다.",
            "이 물건의 모양은 ___하고, 크기는 ___만 합니다.",
            "처음에는 이것이 도움이 될 줄은 생각도 못 했습니다.",
            "하지만 ___을/를 하고 나면 긴장이 풀리고 마음이 ___더라고요."
          ],
          sampleAnswer: "제가 마음이 답답하거나 피곤할 때 즐겨 찾는 물건은 침대 옆에 있는 작은 무드등입니다. 이 조명은 둥근 달처럼 동그랗고, 크기는 제 주먹만 합니다. 처음에는 이런 작은 소품이 얼마나 큰 도움이 될지 생각도 못 했습니다. 하지만 밤에 은은한 노란 불빛을 켜 두고 잔잔한 음악을 들으면, 하루 종일 쌓였던 긴장이 풀리고 마음이 정말 편안해지더라고요."
        }
      },

      "17": {
        id: "17",
        course: "3b",
        titleKo: "두 사람이 연인 사이라니요?",
        titleVi: "Hai người họ là người yêu của nhau cơ á?!",
        topic: "소문과 진실 (Tin đồn & Sự thật)",
        summary: "Học cách bày tỏ sự kinh ngạc hoặc bác bỏ với -다니요?, diễn tả sự nhận thức sau khi trải nghiệm -고 보니(까), cấu trúc giả vờ -(으)ㄴ/는 척하다 và hệ thống từ vựng về tin đồn, quan hệ tình cảm.",

        grammar: [
          {
            id: "g1",
            title: "A/V-다니요?, N(이)라니요?",
            meaning: "Làm gì có chuyện... cơ chứ?! / Nói gì mà... cơ chứ?!",
            explanation: "Dùng để biểu thị sự ngạc nhiên tột độ, khó tin hoặc phản bác/phủ nhận lại một thông tin, lời nói mà người đối thoại vừa đề cập đến.",
            conjugation: [
              { type: "Động từ", rule: "Thì hiện tại: V + -ㄴ/는다니요?, Quá khứ: -았/었다니요?", example: "가다 → 간다니요?, 먹다 → 먹는다니요?, 떠났다 → 떠났다니요?" },
              { type: "Tính từ", rule: "A + -다니요?, Quá khứ: -았/었다니요?", example: "바쁘다 → 바쁘다니요?, 예쁘다 → 예쁘다니요?" },
              { type: "Danh từ", rule: "Patchim + -이라니요? / Không patchim + -라니요?", example: "연인 → 연인이라니요?, 거짓말 → 거짓말이라니요?" }
            ],
            notes: "Cấu trúc này mang sắc thái cảm xúc rất mạnh (kinh ngạc hoặc không đồng tình), chỉ nên dùng với bạn bè, đồng nghiệp thân thiết hoặc người bằng vai phải lứa.",
            examples: [
              { ko: "A: 민호 씨와 지수 씨가 사귄대요. — B: 두 사람이 연인 사이라니요? 말도 안 돼요!", vi: "A: Nghe nói Minho và Jisu đang hẹn hò đấy. — B: Hai người họ là người yêu của nhau cơ á?! Vô lý hết sức!" },
              { ko: "벌써 방학이 다 끝났다니요? 시간이 너무 빠르네요.", vi: "Làm gì có chuyện kỳ nghỉ đã hết veo rồi cơ chứ?! Thời gian trôi nhanh quá chừng." },
              { ko: "제가 거짓말을 했다니요? 저는 분명히 사실대로 말했어요.", vi: "Nói gì mà bảo tôi nói dối cơ chứ?! Tôi rõ ràng đã nói đúng sự thật mà." }
            ],
            quickQuiz: {
              question: "A: '영수 씨가 회사를 그만둔대요.' — B: '영수 씨가 회사를 (그만두다) _____? 지난주에 승진했잖아요!'",
              questionVi: "A: 'Nghe nói Youngsoo sắp nghỉ việc đấy.' — B: 'Youngsoo nghỉ việc cơ á?! Tuần trước anh ấy vừa được thăng chức mà!'",
              options: ["그만둔다니요", "그만두고 보니까", "그만두는 척해요", "그만두려면"],
              correctIndex: 0,
              explanation: "Thể hiện sự bất ngờ và khó tin trước tin Youngsoo nghỉ việc, dùng '그만둔다니요?'."
            }
          },
          {
            id: "g2",
            title: "V-고 보니(까)",
            meaning: "Sau khi (làm gì) rồi mới nhận ra / mới thấy là...",
            explanation: "Diễn tả sau khi người nói đã hoàn thành một hành động hoặc đích thân trải nghiệm một sự việc nào đó thì mới phát hiện ra một sự thật bất ngờ hoặc có sự thay đổi trong nhận thức/cảm xúc.",
            conjugation: [
              { type: "Động từ (không phân biệt patchim)", rule: "+ -고 보니(까)", example: "듣다 → 듣고 보니, 사고 나다 → 사고 보니, 알고 지내다 → 알고 보니" },
              { type: "Biểu hiện quán dụng rất phổ biến", rule: "알고 보니(까) = Hóa ra là..., 듣고 보니(까) = Nghe xong mới thấy..." }
            ],
            notes: "Vế sau thường là một sự thật bất ngờ nằm ngoài dự đoán ban đầu của người nói.",
            examples: [
              { ko: "옷이 예뻐서 샀는데 집에 와서 입고 보니까 사이즈가 너무 작더라고요.", vi: "Thấy áo đẹp nên mua nhưng về nhà mặc thử vào rồi mới thấy kích cỡ bị chật quá." },
              { ko: "처음에는 이상하다고 생각했는데 이야기를 다 듣고 보니까 그럴 수도 있겠네요.", vi: "Ban đầu tôi cứ nghĩ là kỳ lạ, nhưng nghe xong toàn bộ câu chuyện rồi mới thấy hóa ra cũng có lý." },
              { ko: "두 사람이 무척 닮아서 알고 보니 쌍둥이 형제였어요.", vi: "Hai người họ giống nhau đến ngỡ ngàng, hóa ra tìm hiểu ra mới biết là anh em sinh đôi." }
            ],
            quickQuiz: {
              question: "친구의 사연을 자세히 (듣다) _____ 제 오해였다는 것을 깨달았어요.",
              questionVi: "Lắng nghe cặn kẽ tâm sự của bạn rồi tôi mới nhận ra đó là sự hiểu lầm của chính mình.",
              options: ["듣고 보니까", "듣다니요", "듣는 척하면서", "들으려면"],
              correctIndex: 0,
              explanation: "Sau khi nghe xong mới vỡ lẽ ra sự thật, dùng '듣고 보니까'."
            }
          },
          {
            id: "g3",
            title: "A/V-(으)ㄴ/는 척하다 (체하다)",
            meaning: "Giả vờ như... / Làm bộ như...",
            explanation: "Diễn tả hành động làm ra vẻ như một trạng thái hoặc hành động nào đó đang diễn ra, dù trên thực tế hoàn toàn không phải như vậy. Thường dùng trong các tình huống ứng xử tế nhị hoặc né tránh.",
            conjugation: [
              { type: "Động từ thì hiện tại", rule: "V + -는 척하다", example: "보다 → 보는 척하다, 자다 → 자는 척하다, 알다 → 아는 척하다" },
              { type: "Động từ thì quá khứ", rule: "V + -(으)ㄴ 척하다", example: "먹다 → 먹은 척하다, 듣다 → 들은 척하다" },
              { type: "Tính từ", rule: "A + -(으)ㄴ 척하다", example: "예쁘다 → 예쁜 척하다, 바쁘다 → 바쁜 척하다" },
              { type: "Danh từ", rule: "N + 인 척하다", example: "부자 → 부자인 척하다, 학생 → 학생인 척하다" }
            ],
            notes: "Cụm '모르는 척하다' (giả vờ không biết / làm ngơ) và '못 본 척하다' (làm như không nhìn thấy) được người Hàn dùng rất nhiều trong đời sống.",
            examples: [
              { ko: "길에서 옛 연인을 마주쳤지만 모르는 척하고 그냥 지나쳤어요.", vi: "Tình cờ chạm mặt người yêu cũ trên phố nhưng tôi vờ như không quen biết mà cứ thế bước qua." },
              { ko: "민수 씨는 바쁘지 않으면서 귀찮은 일을 피하려고 바쁜 척해요.", vi: "Minsoo chẳng hề bận rộn gì nhưng lại vờ làm bộ bận để trốn tránh việc phiền toái." },
              { ko: "그 소문을 이미 알고 있었지만 친구의 입장을 생각해서 못 들은 척했어요.", vi: "Dù đã biết tin đồn đó từ trước nhưng nghĩ cho thể diện của bạn nên tôi làm như chưa từng nghe thấy." }
            ],
            quickQuiz: {
              question: "동생은 엄마가 방에 들어오시자 공부를 (하다) _____ 책을 펼쳤어요.",
              questionVi: "Thấy mẹ bước vào phòng, đứa em vờ như đang học bài liền mở vội cuốn sách ra.",
              options: ["하는 척하며", "하다니요", "하고 보니까", "하려면"],
              correctIndex: 0,
              explanation: "Hành động giả vờ đang học bài khi mẹ vào phòng: '공부를 하는 척하며'."
            }
          }
        ],

        vocabulary: [
          {
            category: "Tin đồn & Lan truyền thông tin (소문과 전파)",
            words: [
              {
                ko: "소문이 나다",
                hanja: "所聞이 나다",
                en: "rumors arise / word gets around",
                vi: "có tin đồn rộ lên, lan truyền tin đồn",
                image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=400&q=80",
                examples: [
                  { ko: "회사 안에 두 사람이 곧 결혼한다는 소문이 파다하게 났어요.", vi: "Trong công ty rộ lên tin đồn râm ran rằng hai người họ sắp sửa kết hôn." },
                  { ko: "그 식당은 음식이 맛있다고 입소문이 나서 손님이 줄을 서요.", vi: "Quán ăn đó được đồn đại truyền miệng là đồ ăn rất ngon nên khách đứng xếp hàng dài." }
                ]
              },
              {
                ko: "소문이 퍼지다",
                hanja: "所聞이 퍼지다",
                en: "rumor spreads around",
                vi: "tin đồn lan nhanh, lan rộng ra xung quanh",
                examples: [
                  { ko: "SNS를 통해 확인되지 않은 헛소문이 순식간에 전국으로 퍼졌어요.", vi: "Thông qua mạng xã hội, tin đồn thất thiệt chưa kiểm chứng đã lan rộng khắp cả nước chỉ trong chớp mắt." },
                  { ko: "비밀이라고 말했지만 어느새 동네 사람들에게 소문이 다 퍼졌더라고요.", vi: "Dù đã dặn là chuyện bí mật nhưng chẳng mấy chốc tin đồn đã lan ra khắp xóm rồi." }
                ]
              },
              {
                ko: "소문을 내다",
                hanja: "所聞을 내다",
                en: "to start a rumor / spread the word",
                vi: "tung tin đồn, phát tán tin tức",
                examples: [
                  { ko: "아직 확정되지 않은 사실을 함부로 소문내고 다니면 안 돼요.", vi: "Sự thật chưa ngã ngũ thì chớ có đi rêu rao tung tin đồn lung tung." },
                  { ko: "좋은 이벤트 소식을 친구들에게 널리 소문을 내서 같이 참여했어요.", vi: "Tôi đã loan tin sự kiện hấp dẫn cho bạn bè biết để cùng nhau tham gia." }
                ]
              },
              {
                ko: "소문을 퍼뜨리다",
                hanja: "所聞을 퍼뜨리다",
                en: "to spread / circulate a rumor widely",
                vi: "lan truyền tin đồn, phát tán tin tức rộng rãi",
                examples: [
                  { ko: "근거 없는 거짓 소문을 악의적으로 퍼뜨리면 법적인 처벌을 받을 수 있어요.", vi: "Nếu ác ý phát tán những tin đồn dối trá vô căn cứ thì có thể bị xử lý theo pháp luật." },
                  { ko: "누가 그런 엉뚱한 소문을 퍼뜨렸는지 도무지 알 수가 없네요.", vi: "Chẳng thể nào biết nổi ai đã đi lan truyền cái tin đồn vô lý quái đản như thế nữa." }
                ]
              },
              {
                ko: "믿어지지 않다",
                hanja: "",
                en: "to be unbelievable / hard to believe",
                vi: "không thể tin được, khó mà tin nổi",
                examples: [
                  { ko: "두 사람이 그렇게 다정했는데 헤어졌다니 정말 믿어지지 않아요.", vi: "Hai người họ từng tình tứ mặn nồng đến thế mà lại chia tay, thật khó mà tin nổi." },
                  { ko: "내가 꿈꾸던 대학에 최종 합격했다는 소식이 아직도 믿어지지 않아요.", vi: "Tin tức tôi đã chính thức trúng tuyển vào trường đại học mơ ước đến giờ tôi vẫn chưa dám tin." }
                ]
              },
              {
                ko: "소문이 사실이다",
                hanja: "所聞이 事實이다",
                en: "the rumor turns out to be true",
                vi: "tin đồn là sự thật",
                examples: [
                  { ko: "소문이 사실인지 아닌지 확인하기 전까지는 섣불리 판단하지 마세요.", vi: "Trước khi xác minh tin đồn có phải là sự thật hay không thì đừng vội vàng phán xét." },
                  { ko: "동네에 돌던 재개발 소문이 결국 사실로 밝혀져 주민들이 기뻐했어요.", vi: "Tin đồn quy hoạch râm ran trong khu phố cuối cùng đã là sự thật khiến người dân mừng rỡ." }
                ]
              },
              {
                ko: "헛소문",
                hanja: "",
                en: "groundless rumor / false gossip",
                vi: "tin đồn thất thiệt, tin vịt, lời đồn vô căn cứ",
                examples: [
                  { ko: "그 연예인의 열애설은 사실이 아닌 단순한 헛소문으로 밝혀졌어요.", vi: "Tin đồn hẹn hò của ngôi sao đó đã được làm sáng tỏ chỉ là tin đồn thất thiệt vô căn cứ." },
                  { ko: "출처가 불분명한 헛소문에 쉽게 흔들리거나 속지 마세요.", vi: "Đừng vội dao động hay mắc lừa trước những tin đồn nhảm không rõ nguồn gốc." }
                ]
              },
              {
                ko: "발 없는 말이 천 리를 간다",
                hanja: "",
                en: "words have no feet yet travel a thousand miles (gossip travels fast)",
                vi: "lời nói không chân đi ngàn dặm (tiếng lành đồn xa tiếng dữ đồn xa)",
                examples: [
                  { ko: "'발 없는 말이 천 리를 간다'고 하니 말 한마디도 항상 조심해야 해요.", vi: "Các cụ bảo 'Lời nói không chân đi ngàn dặm', nên từng câu ăn tiếng nói lúc nào cũng phải cẩn trọng." },
                  { ko: "가볍게 건넨 농담이 와전되어 퍼지는 걸 보고 속담의 뜻을 실감했어요.", vi: "Nhìn câu đùa bâng quơ bị thêu dệt tam sao thất bản, tôi mới thấm thía câu tục ngữ trên." }
                ]
              }
            ]
          },
          {
            category: "Mối quan hệ & Sự thật (관계 & 진실)",
            words: [
              {
                ko: "연인 사이",
                hanja: "戀人 사이",
                en: "romantic couple / lovers",
                vi: "mối quan hệ người yêu, cặp đôi",
                image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=400&q=80",
                examples: [
                  { ko: "두 사람은 오랜 친구 사이에서 최근에 연인 사이로 발전했어요.", vi: "Hai người họ từ tình bạn lâu năm dạo gần đây đã tiến triển thành người yêu của nhau." },
                  { ko: "연인 사이에는 서로를 향한 신뢰와 배려가 가장 바탕이 되어야 해요.", vi: "Trong mối quan hệ tình cảm, sự tin tưởng và thấu hiểu lẫn nhau phải là nền tảng cốt lõi." }
                ]
              },
              {
                ko: "열애설",
                hanja: "熱愛說",
                en: "dating rumor (of celebrities)",
                vi: "tin đồn hẹn hò, tin đồn tình cảm (của người nổi tiếng)",
                examples: [
                  { ko: "유명 배우와 아이돌 가수의 열애설이 아침 뉴스 1위를 차지했어요.", vi: "Tin đồn hẹn hò giữa nam diễn viên nổi tiếng và nữ ca sĩ thần tượng đứng đầu bảng tin sáng nay." },
                  { ko: "소속사에서는 열애설에 대해 사실무근이라고 공식 입장을 발표했어요.", vi: "Công ty quản lý đã ra thông cáo chính thức khẳng định tin đồn hẹn hò là hoàn toàn vô căn cứ." }
                ]
              },
              {
                ko: "우연히",
                hanja: "偶然히",
                en: "by chance / accidentally / coincidentally",
                vi: "tình cờ, ngẫu nhiên",
                examples: [
                  { ko: "주말에 서점에 들렀다가 중학교 때 동창을 우연히 마주쳤어요.", vi: "Cuối tuần ghé hiệu sách, tôi tình cờ chạm mặt một người bạn học cùng hồi cấp hai." },
                  { ko: "카페에서 커피를 마시다가 우연히 옆 테이블의 대화를 듣게 되었어요.", vi: "Đang ngồi uống cà phê thì tôi vô tình nghe được câu chuyện của bàn bên cạnh." }
                ]
              },
              {
                ko: "자세히",
                hanja: "仔細히",
                en: "in detail / closely / thoroughly",
                vi: "tỉ mỉ, cặn kẽ, chi tiết",
                examples: [
                  { ko: "서류에 적힌 주의 사항을 자세히 읽어 보신 후에 서명해 주세요.", vi: "Xin vui lòng đọc kỹ lưỡng các điều khoản lưu ý trên văn bản rồi hẵng ký tên." },
                  { ko: "사건의 전말을 자세히 들여다보니 당사자 간의 오해가 깊었더라고요.", vi: "Khi nhìn nhận cặn kẽ đầu đuôi sự việc thì thấy hiểu lầm giữa đôi bên đã quá sâu sắc." }
                ]
              },
              {
                ko: "솔직히",
                hanja: "率直히",
                en: "honestly / frankly",
                vi: "thành thật mà nói, thẳng thắn",
                examples: [
                  { ko: "솔직히 말씀드리면 처음에는 그 소문을 믿지 않았어요.", vi: "Thành thật mà nói thì lúc đầu tôi chẳng hề tin vào lời đồn đại đó." },
                  { ko: "자신의 잘못을 솔직히 인정하고 사과하는 용기가 필요해요.", vi: "Cần phải có dũng khí để thẳng thắn thừa nhận lỗi lầm và nói lời xin lỗi." }
                ]
              },
              {
                ko: "분명히",
                hanja: "分明히",
                en: "clearly / definitely / undoubtedly",
                vi: "rõ ràng, chắc chắn là",
                examples: [
                  { ko: "제가 어제 두 사람이 다정하게 손을 잡고 걷는 모습을 분명히 봤어요.", vi: "Hôm qua chính mắt tôi đã nhìn thấy rõ ràng hai người họ nắm tay nhau tình tứ đi dạo." },
                  { ko: "이번 프로젝트는 우리 팀원들이 분명히 성공시킬 수 있을 거예요.", vi: "Dự án lần này các thành viên trong đội của chúng ta chắc chắn sẽ hoàn thành thắng lợi." }
                ]
              },
              {
                ko: "그럴 리가 없다",
                hanja: "",
                en: "there's no way / that cannot be true",
                vi: "làm gì có chuyện đó, không đời nào như thế",
                examples: [
                  { ko: "평소에 성실하기로 소문난 영수 씨가 거짓말을 했을 리가 없어요.", vi: "Người vốn nổi tiếng chăm chỉ thành thật như anh Youngsoo thì không đời nào lại nói dối." },
                  { ko: "A: 저 두 사람 싸웠대요. — B: 방금 전까지 웃고 있었는데 그럴 리가 없어요.", vi: "A: Nghe nói hai người đó cãi nhau đấy. — B: Vừa nãy họ còn cười nói mà, làm gì có chuyện đó!" }
                ]
              },
              {
                ko: "오해를 풀다",
                hanja: "誤解를 풀다",
                en: "to clear up a misunderstanding",
                vi: "hóa giải hiểu lầm, giải tỏa khúc mắc",
                examples: [
                  { ko: "서로 솔직한 대화를 나눈 끝에 마침내 오해를 풀고 화해했어요.", vi: "Sau khi thẳng thắn trò chuyện chân thành, cuối cùng chúng tôi đã gỡ bỏ được hiểu lầm và làm lành." },
                  { ko: "작은 오해를 제때 풀지 않으면 나중에 큰 갈등으로 번질 수 있어요.", vi: "Hiểu lầm nhỏ nếu không kịp thời hóa giải thì về sau rất dễ bùng phát thành mâu thuẫn lớn." }
                ]
              },
              {
                ko: "해명하다",
                hanja: "解明하다",
                en: "to clarify / explain / debunk",
                vi: "thanh minh, giải trình sự thật",
                examples: [
                  { ko: "인터넷에 퍼진 악성 루머에 대해 회사가 공식 자료를 내고 해명했어요.", vi: "Công ty đã phát hành tài liệu chính thức để thanh minh về những tin đồn ác ý lan tràn trên mạng." },
                  { ko: "억울한 누명을 벗기 위해 직접 기자회견을 열고 사실관계를 해명했어요.", vi: "Để rũ bỏ nỗi oan ức, anh ấy đã đích thân mở họp báo làm sáng tỏ mọi ngọn ngành sự việc." }
                ]
              },
              {
                ko: "당황하다",
                hanja: "唐惶하다",
                en: "to be flustered / perplexed / taken aback",
                vi: "bối rối, ngỡ ngàng, hoang mang",
                examples: [
                  { ko: "자신에 대한 엉뚱한 열애설 기사를 보고 무척 당황했어요.", vi: "Nhìn thấy bài báo tin đồn hẹn hò vô căn cứ về mình, tôi thấy vô cùng bối rối." },
                  { ko: "예상치 못한 질문을 받았을 때 당황하지 않고 침착하게 대답했어요.", vi: "Khi nhận được câu hỏi ngoài dự kiến, tôi không hề lúng túng mà bình tĩnh trả lời." }
                ]
              },
              {
                ko: "부인하다",
                hanja: "否認하다",
                en: "to deny / disclaim",
                vi: "phủ nhận, chối bỏ",
                examples: [
                  { ko: "그 연예인은 인터뷰에서 열애설에 대해 사실무근이라며 강력히 부인했어요.", vi: "Trong bài phỏng vấn, ngôi sao đó kịch liệt phủ nhận tin đồn hẹn hò và khẳng định hoàn toàn vô căn cứ." },
                  { ko: "자신의 잘못을 무조건 부인하기보다는 솔직하게 반성해야 해요.", vi: "Thay vì khăng khăng phủ nhận lỗi lầm của mình, bạn nên thành khẩn kiểm điểm bản thân." }
                ]
              },
              {
                ko: "인정하다",
                hanja: "認定하다",
                en: "to admit / acknowledge",
                vi: "thừa nhận, công nhận",
                examples: [
                  { ko: "두 사람은 오랜 열애설 끝에 공식적으로 연인 관계임을 인정했어요.", vi: "Sau thời gian dài dính tin đồn hẹn hò, hai người họ đã chính thức thừa nhận mối quan hệ yêu đương." },
                  { ko: "자신의 부족함을 겸허히 인정하고 남의 조언을 귀담아들으세요.", vi: "Hãy khiêm tốn thừa nhận sự thiếu sót của bản thân và lắng nghe lời khuyên của người khác." }
                ]
              }
            ]
          }
        ],

        dialogues: [
          {
            title: "대화 1 · Minho và Jisu xôn xao về tin đồn hẹn hò",
            audioText: "지수 씨, 회사 로비에서 영수 씨와 유나 씨가 다정하게 커피를 마시는 모습을 봤어요? 네, 저도 봤어요. 두 사람이 연인 사이라는 소문이 사내에 쫙 퍼졌더라고요. 두 사람이 연인 사이라니요? 그냥 친한 입사 동기일 뿐인데요! 그럴 리가 없다고 생각했는데, 주말에도 둘이 영화관에 함께 있는 걸 본 사람이 있대요. 그래요? 듣고 보니 요즘 두 사람이 부쩍 가까워진 것 같기는 하네요.",
            lines: [
              { speaker: "민호", ko: "지수 씨, 회사 로비에서 영수 씨와 유나 씨가 다정하게 커피를 마시는 모습을 봤어요?", vi: "Jisu ơi, bạn có thấy cảnh anh Youngsoo và chị Yuna ngồi uống cà phê tình tứ ở sảnh công ty không?" },
              { speaker: "지수", ko: "네, 저도 봤어요. 두 사람이 연인 사이라는 소문이 사내에 쫙 퍼졌더라고요.", vi: "Có chứ, tôi cũng thấy. Trong công ty đang lan truyền rầm rộ tin đồn hai người họ là một cặp đấy." },
              { speaker: "민호", ko: "두 사람이 연인 사이라니요? 그냥 친한 입사 동기일 뿐인데요!", vi: "Hai người họ là người yêu của nhau cơ á?! Họ chỉ là bạn đồng nghiệp cùng đợt vào công ty thôi mà!" },
              { speaker: "지수", ko: "저도 처음엔 그럴 리가 없다고 생각했는데, 주말에도 둘이 영화관에 함께 있는 걸 본 사람이 있대요.", vi: "Lúc đầu tôi cũng nghĩ không đời nào như thế, nhưng nghe bảo có người tận mắt thấy cuối tuần hai người đi xem phim cùng nhau nữa cơ." },
              { speaker: "민호", ko: "그래요? 듣고 보니 요즘 두 사람이 부쩍 가까워진 것 같기는 하네요.", vi: "Thế à? Nghe bạn nói thế rồi ngẫm lại mới thấy dạo này hai người họ thân thiết hơn hẳn thật đấy." }
            ],
            comprehension: [
              {
                question: "사내에 퍼진 소문의 내용은 무엇입니까?",
                options: [
                  "영수 씨와 유나 씨가 함께 회사를 그만둔다는 소문",
                  "영수 씨와 유나 씨가 연인 사이라는 소문",
                  "두 사람이 크게 다투고 절교했다는 소문",
                  "두 사람이 해외 지사로 발령받았다는 소문"
                ],
                correctIndex: 1,
                explanation: "Hội thoại nêu: '두 사람이 연인 사이라는 소문이 사내에 쫙 퍼졌더라고요.'"
              },
              {
                question: "민호 씨의 반응 변화로 알맞은 것은?",
                options: [
                  "처음부터 소문을 굳게 믿었다.",
                  "처음에는 믿기 어려워하다가, 지수 씨의 말을 듣고 보니 그럴 수도 있겠다고 생각했다.",
                  "지수 씨에게 화를 내며 자리를 떴다.",
                  "소문을 퍼뜨린 사람을 찾아내겠다고 했다."
                ],
                correctIndex: 1,
                explanation: "Ban đầu Minho thốt lên: '두 사람이 연인 사이라니요?', nhưng sau đó nói: '듣고 보니 요즘 두 사람이 부쩍 가까워진 것 같기는 하네요.'"
              }
            ]
          },
          {
            title: "대화 2 · Nói về tin đồn trên mạng xã hội và sự thấu hiểu",
            audioText: "마이클 씨, 어제 인터넷에 올라온 그 기사 봤어요? 유명 셰프 식당에 문제가 있다는 글이요. 아, 그거요? 저도 처음엔 깜짝 놀랐는데 알고 보니까 악의적으로 지어낸 헛소문이더라고요. 역시 사실을 자세히 확인하지 않고 소문만 믿으면 안 되겠어요. 맞아요. '발 없는 말이 천 리를 간다'고 하잖아요. 당사자가 억울하지 않도록 오해가 빨리 풀렸으면 좋겠어요.",
            lines: [
              { speaker: "유나", ko: "마이클 씨, 어제 인터넷에 올라온 그 기사 봤어요? 유명 셰프 식당에 문제가 있다는 글이요.", vi: "Michael ơi, bạn có đọc bài viết đăng trên mạng hôm qua không? Bài tố quán ăn của đầu bếp nổi tiếng có vấn đề ấy." },
              { speaker: "마이클", ko: "아, 그거요? 저도 처음엔 깜짝 놀랐는데 알고 보니까 악의적으로 지어낸 헛소문이더라고요.", vi: "À, vụ đó hả? Mới đầu tôi cũng giật mình sửng sốt, nhưng tìm hiểu ra mới biết đó là tin đồn nhảm do ai đó ác ý bịa đặt." },
              { speaker: "유나", ko: "역시 사실을 자세히 확인하지 않고 소문만 믿으면 안 되겠어요.", vi: "Quả nhiên là không thể cứ thế tin ngay vào lời đồn khi chưa kiểm chứng sự thật cặn kẽ." },
              { speaker: "마이클", ko: "맞아요. '발 없는 말이 천 리를 간다'고 하잖아요. 당사자가 억울하지 않도록 오해가 빨리 풀렸으면 좋겠어요.", vi: "Đúng thế. Người xưa bảo 'Lời nói không chân đi ngàn dặm' mà. Mong sao khúc mắc sớm được hóa giải để người trong cuộc đỡ chịu nỗi oan ức." }
            ],
            comprehension: [
              {
                question: "인터넷에 올라온 식당 관련 글의 진실은 무엇이었습니까?",
                options: [
                  "식당 주인이 직접 올린 홍보 글이었다.",
                  "악의적으로 지어낸 헛소문이었다.",
                  "정부 기관에서 공식 발표한 내용이었다.",
                  "신문사 기자가 취재하여 밝혀낸 사실이었다."
                ],
                correctIndex: 1,
                explanation: "Michael nói: '알고 보니까 악의적으로 지어낸 헛소문이더라고요.'"
              }
            ]
          }
        ],

        speaking: {
          title: "Nói về Tin đồn hoặc Một sự hiểu lầm bạn từng trải qua",
          guide: "Thực hành trả lời 3 câu hỏi dưới đây trong 1-2 phút. Hãy sử dụng mẫu ngạc nhiên '-다니요?', cấu trúc nhận thức 'V-고 보니(까)' và biểu hiện '오해를 풀다'.",
          prompts: [
            "1. 자신에 대한 엉뚱한 소문이나 오해를 받아 본 경험이 있습니까? (Bạn đã bao giờ gặp phải tin đồn vô lý hoặc bị hiểu lầm về mình chưa?)",
            "2. 그 소문을 처음 들었을 때 어떤 기분이 들었습니까? (Khi lần đầu nghe thấy tin đồn đó, bạn cảm thấy thế nào?)",
            "3. 그 오해를 풀기 위해 어떻게 행동했습니까? (Bạn đã làm gì để hóa giải sự hiểu lầm đó?)"
          ],
          sampleAnswer: "대학교 때 제가 휴학하고 유학을 떠난다는 엉뚱한 소문이 과에 퍼진 적이 있었습니다. 동기들이 제게 언제 출국하느냐고 물었을 때, 제가 유학을 간다니요? 정말 황당하고 어이가 없었습니다. 알고 보니까 제가 방학 동안 어학원에 다니며 시험공부를 했던 것을 누군가 오해하고 소문을 낸 것이더라고요. 그래서 저는 친구들에게 솔직하게 사정을 설명하고 오해를 바로잡았습니다. 소문이 퍼지는 속도가 무척 빠르다는 것을 실감한 경험이었습니다."
        },

        reading: {
          title: "Đọc hiểu: Tác hại của tin đồn trên mạng xã hội (SNS 시대의 소문과 진실)",
          passage: "현대 사회는 스마트폰과 소셜 미디어(SNS)의 발달로 정보가 빛의 속도로 전파되는 시대를 살고 있습니다. 하지만 정보의 전달이 편리해진 만큼, 사실이 확인되지 않은 가짜 뉴스나 악성 루머 역시 걷잡을 수 없이 퍼져 나가는 부작용을 낳고 있습니다. 옛 속담에 '발 없는 말이 천 리를 간다'고 했지만, 오늘날의 디지털 소문은 단 몇 초 만에 전 세계로 퍼져 나갑니다.\n\n문제는 많은 사람들이 소문의 진위 여부를 자세히 확인하지 않고 자극적인 내용만을 믿어 버린다는 점입니다. 심지어 사실이 아니라는 해명 글이 올라와도, 이미 퍼진 소문을 진실이라고 믿으며 당사자에게 비난의 화살을 돌리기도 합니다. 억울한 피해자가 생기지 않도록 하려면, 확인되지 않은 소문을 무분별하게 퍼뜨리지 않고 비판적인 시각으로 정보를 선별하는 성숙한 시민 의식이 절실히 요구됩니다.",
          questions: [
            {
              question: "본문에서 지적한 SNS 시대 소문의 가장 큰 문제점은 무엇입니까?",
              options: [
                "소문이 너무 느리게 퍼져서 사람들이 답답해한다.",
                "사실 확인을 거치지 않은 가짜 뉴스나 악성 루머가 순식간에 퍼져 무고한 피해자를 낳는다.",
                "인터넷 요금이 너무 비싸서 소문을 읽지 못한다.",
                "젊은 층이 소셜 미디어를 사용하지 않는다."
              ],
              correctIndex: 1,
              explanation: "Bài đọc nêu: '사실이 확인되지 않은 가짜 뉴스나 악성 루머 역시 걷잡을 수 없이 퍼져 나가는 부작용을 낳고 있습니다.'"
            },
            {
              question: "소문으로 인한 피해를 줄이기 위해 글쓴이가 강조한 태도는 무엇입니까?",
              options: [
                "모든 인터넷 뉴스를 아예 읽지 않는다.",
                "확인되지 않은 소문을 함부로 퍼뜨리지 않고 비판적으로 정보를 선별한다.",
                "소문이 나면 무조건 경찰에 신고한다.",
                "친구들과만 비밀 이야기를 나눈다."
              ],
              correctIndex: 1,
              explanation: "Đoạn kết nhấn mạnh: '확인되지 않은 소문을 무분별하게 퍼뜨리지 않고 비판적인 시각으로 정보를 선별하는 성숙한 시민 의식이 절실히 요구됩니다.'"
            }
          ]
        },

        writing: {
          title: "Viết đoạn văn: Thái độ đúng đắn trước những lời đồn (소문에 대처하는 우리의 자세)",
          guide: "Hãy viết 5-6 câu tiếng Hàn nêu quan điểm của bạn về tin đồn trong cuộc sống. Sử dụng cấu trúc -다니요, V-고 보니, và thành ngữ 발 없는 말이 천 리를 간다.",
          frame: [
            "우리는 일상생활에서 종종 다양한 소문을 듣게 됩니다.",
            "옛 속담처럼 '발 없는 말이 천 리를 간다'고 하듯이 ___.",
            "하지만 겉으로 보이는 것만 믿고 ___다니요? 그것은 매우 위험합니다.",
            "어떤 이야기를 자세히 듣고 보니까 ___ 경우가 많기 때문입니다.",
            "따라서 우리는 사실을 직접 확인하기 전에는 함부로 소문을 내지 말아야 합니다."
          ],
          sampleAnswer: "우리는 일상생활에서 종종 사람들에 대한 다양한 소문을 듣게 됩니다. 옛 속담에 '발 없는 말이 천 리를 간다'고 하듯이 소문은 눈 깜짝할 사이에 멀리 퍼져 나갑니다. 하지만 정확한 사실 확인도 없이 소문만 듣고 사람을 판단하다니요? 그것은 당사자에게 큰 상처를 주는 위험한 행동입니다. 겉보기에는 이상해 보여도 당사자의 사정을 자세히 듣고 보니까 큰 오해였던 경우가 많기 때문입니다. 따라서 우리는 확인되지 않은 이야기를 함부로 옮기지 않는 지혜를 가져야 합니다."
        }
      }
    }
  },

  "3a": {
    name: "Seoul Korean 3A",
    description: "Giáo trình Tiếng Hàn Seoul Trung cấp 3A (Đang cập nhật các bài tiếp theo)",
    lessons: {}
  },
"ilk4": {
  "name": "I Love Korean 4",
  "description": "Giáo trình Tiếng Hàn I Love Korean 4 (Đại học Quốc gia Seoul - SNU LEI)",
  "lessons": {
    "3": {
      "id": "3",
      "course": "ilk4",
      "titleKo": "소비 (인터넷으로 사면 얼마나 편리한데요 / 이 티셔츠는 하얀색밖에 없는데요)",
      "titleVi": "Tiêu dùng & Mua sắm (Mua trên mạng tiện lợi biết bao / Chiếc áo phông này chỉ có màu trắng thôi)",
      "topic": "소비 생활과 쇼핑 습관 (Đời sống tiêu dùng & Thói quen mua sắm)",
      "summary": "Tổng hợp trọn vẹn 단원 3 sách I Love Korean 4 (gồm 1과 & 2과): Học cách truyền đạt câu mệnh lệnh gián tiếp (-(으)라고 하다), nhấn mạnh mức độ cảm thán (얼마나 -(으)ㄴ/는데요), đuôi câu cảm thán khẩu ngữ (A-다!, V-ㄴ/는다!, N(이)다!), và biểu hiện giới hạn duy nhất (N밖에 + phủ định).",
      "grammar": [
        {
          "id": "ilk3_g1",
          "title": "V-(으)라고 하다, V-지 말라고 하다",
          "meaning": "Bảo / Yêu cầu (ai đó) làm gì (hoặc đừng làm gì)... (Gián tiếp câu mệnh lệnh)",
          "explanation": "Dùng để truyền đạt lại một mệnh lệnh, yêu cầu hoặc lời khuyên bảo (명령문) từ người nói khác hoặc chính mình tới đối phương. Tương đương tiếng Việt: '...bảo làm gì', '...bảo đừng làm gì'.\\n\\nDạng phủ định là 'V-지 말라고 하다'. Khi chủ thể ra lệnh là người lớn tuổi, bề trên, ta dùng dạng kính ngữ '-(으)라고 하시다'.\\n\\nĐặc biệt lưu ý: Khi mệnh lệnh ban đầu yêu cầu làm việc gì đó vì lợi ích của CHÍNH NGƯỜI NÓI (vd: '나를 도와줘') thì khi tường thuật lại đổi '주다' thành '달라고 하다' (vd: '도와 달라고 했어요'). Ngược lại, nếu làm việc đó cho NGƯỜI THỨ BA thì vẫn giữ nguyên '주라고 하다'.",
          "conjugation": [
            {
              "type": "Gốc động từ kết thúc bằng Nguyên âm hoặc phụ âm 'ㄹ'",
              "rule": "+ -라고 하다",
              "example": "사다 → 사라고 하다, 가다 → 가라고 하다, 만들다 → 만들라고 하다"
            },
            {
              "type": "Gốc động từ kết thúc bằng Phụ âm (có patchim)",
              "rule": "+ -으라고 하다",
              "example": "먹다 → 먹으라고 하다, 읽다 → 읽으라고 하다, 찾다 → 찾으라고 하다"
            },
            {
              "type": "Bất quy tắc ㄷ, ㅂ, ㅅ",
              "rule": "Biến đổi gốc trước khi gắn",
              "example": "듣다 → 들으라고 하다, 돕다 → 도우라고 하다, 짓다 → 지으라고 하다"
            },
            {
              "type": "Dạng phủ định (Bảo đừng làm)",
              "rule": "+ -지 말라고 하다",
              "example": "늦다 → 늦지 말라고 하다, 열다 → 열지 말라고 하다, 충동구매하다 → 충동구매하지 말라고 하다"
            }
          ],
          "notes": "Phân biệt: '-(으)라고 하다' (tường thuật mệnh lệnh: A bảo B làm), '-자고 하다' (tường thuật rủ rê: A rủ B cùng làm), '-다고 하다' (tường thuật trần thuật: A nói rằng...).",
          "examples": [
            {
              "ko": "엄마가 저한테 노트북 가격 좀 인터넷으로 알아보라고 하셨어요.",
              "vi": "Mẹ bảo tôi tra cứu giá máy tính xách tay trên mạng xem sao."
            },
            {
              "ko": "친구가 중요한 약속 시간에 늦지 말라고 신신당부했어요.",
              "vi": "Bạn tôi đã dặn dò tha thiết rằng đừng đến trễ vào giờ hẹn quan trọng."
            },
            {
              "ko": "의사 선생님께서 위 건강을 위해서 술을 마시지 말라고 하셨어요.",
              "vi": "Bác sĩ dặn tôi vì sức khỏe của dạ dày nên đừng uống rượu bia nữa."
            },
            {
              "ko": "수미 씨가 너무 바쁘다면서 저한테 서류 정리를 좀 도와 달라고 했어요.",
              "vi": "Sumi bảo dạo này bận quá nên đã nhờ tôi phụ giúp sắp xếp lại giấy tờ tài liệu."
            }
          ],
          "quickQuiz": {
            "question": "Chuyển câu mệnh lệnh trực tiếp sau sang gián tiếp: 선생님께서 '수업 시간에 떠들지 마세요!'라고 말씀하셨습니다.",
            "options": [
              "선생님께서 수업 시간에 떠들지 말라고 하셨습니다.",
              "선생님께서 수업 시간에 떠들자고 하셨습니다.",
              "선생님께서 수업 시간에 떠들라고 하셨습니다.",
              "선생님께서 수업 시간에 떠든다고 하셨습니다."
            ],
            "correct": 0,
            "explanation": "Câu mệnh lệnh phủ định '떠들지 마세요' (Đừng làm ồn) khi chuyển sang câu gián tiếp trở thành '떠들지 말라고 하다'."
          }
        },
        {
          "id": "ilk3_g2",
          "title": "얼마나 A-(으)ㄴ데요, 얼마나 V-는데요",
          "meaning": "...biết bao nhiêu / vô cùng... (nhấn mạnh mức độ, cảm thán)",
          "explanation": "Dùng trong khẩu ngữ để nhấn mạnh mức độ rất cao của một trạng thái hoặc hành động nào đó. Người nói dùng cấu trúc này để giãi bày cảm xúc cảm thán, ngạc nhiên hoặc khẳng định một sự thật vượt ngoài tưởng tượng của người nghe.\\n\\nTương đương tiếng Việt: '...biết bao', 'vô cùng...', 'không biết là... dường nào'. Thường kết hợp với các phó từ chỉ mức độ như '잘', '많이' khi đi với động từ.",
          "conjugation": [
            {
              "type": "Tính từ (A) không có patchim",
              "rule": "얼마나 + A-ㄴ데요",
              "example": "싸다 → 얼마나 싼데요, 예쁘다 → 얼마나 예쁜데요, 편하다 → 얼마나 편한데요"
            },
            {
              "type": "Tính từ (A) có patchim",
              "rule": "얼마나 + A-은데요",
              "example": "좋다 → 얼마나 좋은데요, 많다 → 얼마나 많은데요, 작다 → 얼마나 작은데요"
            },
            {
              "type": "Động từ (V) hiện tại",
              "rule": "얼마나 + V-는데요",
              "example": "잘하다 → 얼마나 잘하는데요, 사다 → 얼마나 사는데요, 먹다 → 얼마나 먹는데요"
            },
            {
              "type": "Thì Quá khứ",
              "rule": "얼마나 + -았/었는데요",
              "example": "추웠다 → 얼마나 추웠는데요, 기다렸다 → 얼마나 기다렸는데요"
            }
          ],
          "notes": "Ngữ điệu khi phát âm cấu trúc này thường ngân dài ở '얼마나' và hạ giọng nhấn ở đuôi '-데요' để tăng hiệu quả biểu cảm.",
          "examples": [
            {
              "ko": "인터넷 쇼핑몰에서 사면 가격도 싸고 집 앞까지 배송되니까 얼마나 편리한데요.",
              "vi": "Mua sắm ở các trang thương mại điện tử giá vừa rẻ lại được giao tận cửa nhà nên tiện lợi biết bao nhiêu."
            },
            {
              "ko": "저 가수가 콘서트에서 노래를 얼마나 감동적으로 잘 부르는데요.",
              "vi": "Ca sĩ ấy hát trong buổi biểu diễn trực tiếp hay và truyền cảm biết dường nào."
            },
            {
              "ko": "어제 날씨가 얼마나 추웠는데요. 바람이 너무 불어서 밖으로 나갈 수가 없었어요.",
              "vi": "Hôm qua trời lạnh buốt biết bao nhiêu. Gió thổi dữ dội đến mức chẳng thể bước chân ra ngoài."
            },
            {
              "ko": "우리 어머니는 손재주가 좋으셔서 음식을 얼마나 맛있게 만드시는데요.",
              "vi": "Mẹ tôi khéo tay lắm, nấu món gì cũng ngon lành biết bao."
            }
          ],
          "quickQuiz": {
            "question": "A: '주말에 등산 다녀왔어요? 힘들지 않았어요?' — B: '정상에서 내려다본 경치가 [ ________ ].'",
            "options": [
              "얼마나 아름다웠는데요",
              "아름답지 말라고 했어요",
              "아름다운 것밖에 없어요",
              "아름답다고 했어요"
            ],
            "correct": 0,
            "explanation": "B dùng cấu trúc quá khứ cảm thán '얼마나 아름다웠는데요' (Đẹp biết bao nhiêu) để nhấn mạnh cảnh sắc tuyệt vời nhìn từ đỉnh núi."
          }
        },
        {
          "id": "ilk3_g3",
          "title": "A-다!, V-ㄴ다/는다!, N(이)다!",
          "meaning": "...quá!, ...rồi này! (đuôi câu cảm thán khẩu ngữ)",
          "explanation": "Dùng trong khẩu ngữ thân mật khi người nói đột nhiên nhìn thấy, cảm nhận hoặc chứng kiến một sự việc trước mắt và thốt lên lời cảm thán hoặc reo vui. Thường đứng một mình hoặc đi sau các thán từ như: 와! (Oa!), 어! (Ơ!), 아이고! (Trời ơi!).\\n\\nĐây thực chất là hình thức câu trần thuật dạng 반말 (nói trống không) nhưng khi dùng với ngữ điệu cảm thán nâng cao thì trở thành câu bộc lộ cảm xúc tức thời.",
          "conjugation": [
            {
              "type": "Tính từ (A)",
              "rule": "+ -다!",
              "example": "예쁘다 → 예쁘다!, 좋다 → 좋다!, 춥다 → 춥다!, 맛있다 → 맛있다!"
            },
            {
              "type": "Động từ (V) không patchim hoặc patchim 'ㄹ'",
              "rule": "+ -ㄴ다!",
              "example": "가다 → 간다!, 오다 → 온다!, 날다 → 난다!"
            },
            {
              "type": "Động từ (V) có patchim",
              "rule": "+ -는다!",
              "example": "먹다 → 먹는다!, 읽다 → 읽는다!, 웃다 → 웃는다!"
            },
            {
              "type": "Danh từ (N)",
              "rule": "+ -(이)다!",
              "example": "선물 → 선물이다!, 버스 → 버스다!, 떡볶이 → 떡볶이다!"
            }
          ],
          "notes": "Chỉ dùng với bản thân (tự nói một mình) hoặc với bạn bè thân thiết, người nhỏ tuổi hơn. Không được dùng trực tiếp với người lớn tuổi hoặc cấp trên.",
          "examples": [
            {
              "ko": "와, 저 매장에 진열된 가방 디자인 정말 예쁘다!",
              "vi": "Oa, mẫu túi xách trưng bày trong cửa hàng kia đẹp quá chừng!"
            },
            {
              "ko": "어, 밖을 봐! 드디어 첫눈이 온다!",
              "vi": "Ơ, nhìn ra ngoài kìa! Cuối cùng tuyết đầu mùa cũng rơi rồi!"
            },
            {
              "ko": "저기 우리가 기다리던 버스 온다! 빨리 타자.",
              "vi": "Kìa, chiếc xe buýt chúng mình đang đợi tới rồi! Mau lên xe thôi."
            },
            {
              "ko": "와, 떡볶이다! 냄새만 맡아도 정말 맛있겠다.",
              "vi": "Oa, bánh gạo cay tteokbokki kìa! Mới ngửi mùi thôi đã thấy ngon tuyệt cú mèo rồi."
            }
          ],
          "quickQuiz": {
            "question": "Khi nhìn thấy bạn mình vẽ một bức tranh tuyệt đẹp, câu cảm thán tự nhiên nhất là:",
            "options": [
              "와, 그림 정말 잘 그린다!",
              "와, 그림 정말 그리라고 한다!",
              "와, 그림밖에 없다!",
              "와, 그림을 그려야 했는데!"
            ],
            "correct": 0,
            "explanation": "Động từ '그리다' kết thúc bằng nguyên âm, kết hợp đuôi cảm thán '-ㄴ다!' thành '잘 그린다!' (Vẽ đẹp quá!)."
          }
        },
        {
          "id": "ilk3_g4",
          "title": "N밖에",
          "meaning": "Chỉ... / ngoài... ra không còn gì khác (luôn đi với phủ định)",
          "explanation": "Gắn sau danh từ để biểu thị sự giới hạn duy nhất, mang hàm ý rằng ngoài đối tượng hoặc số lượng đó ra thì không còn sự lựa chọn, phương án hoặc khả năng nào khác.\\n\\nQUY TẮC BẮT BUỘC: Đuôi câu phía sau của 'N밖에' PHẢI LUÔN LÀ DẠNG PHỦ ĐỊNH, phổ biến nhất là: 안, 못, 없다, 모르다.\\n\\nSo sánh với 'N만':\\n- 'N만' dùng được trong cả câu khẳng định lẫn phủ định (vd: '사과만 샀어요' [O], '사과만 안 샀어요' [O]).\\n- 'N밖에' bắt buộc phải đi với phủ định, mang sắc thái tiếc nuối, thiếu thốn, ít ỏi hơn mong đợi (vd: '사과밖에 안 샀어요' [O], '사과밖에 샀어요' [X]).",
          "conjugation": [
            {
              "type": "Danh từ có patchim hay không có patchim",
              "rule": "+ 밖에 + đuôi phủ định (안, 못, 없다, 모르다)",
              "example": "하얀색 → 하얀색밖에 없다, 너 → 너밖에 없다, 물 → 물밖에 안 마시다"
            },
            {
              "type": "Số lượng / Thời gian",
              "rule": "+ 밖에 + phủ định",
              "example": "하나 → 하나밖에 없다, 10분 → 10분밖에 안 걸리다, 세 시간 → 세 시간밖에 못 자다"
            }
          ],
          "notes": "Trong khẩu ngữ: '너밖에 없어' nghĩa là 'Trên đời này anh/em chỉ có mỗi mình em/anh thôi' (thể hiện sự quý giá, duy nhất).",
          "examples": [
            {
              "ko": "손님, 죄송하지만 이 셔츠는 현재 하얀색밖에 안 남아 있습니다.",
              "vi": "Thưa quý khách, rất tiếc là mẫu áo sơ mi này hiện chỉ còn sót lại duy nhất màu trắng thôi ạ."
            },
            {
              "ko": "요즘 과제를 하느라 어젯밤에도 잠을 세 시간밖에 못 잤어요.",
              "vi": "Dạo này bận làm bài tập lớn nên đêm qua tôi cũng chỉ chợp mắt được vỏn vẹn ba tiếng đồng hồ."
            },
            {
              "ko": "지갑을 열어 보니까 천 원짜리 지폐 한 장밖에 없네요.",
              "vi": "Mở ví ra xem thì chỉ còn trơ trọi đúng một tờ tiền một nghìn won thôi."
            },
            {
              "ko": "주말에 시간이 없어서 가까운 인천밖에 못 다녀왔어요.",
              "vi": "Cuối tuần không có nhiều thời gian nên tôi chỉ đi được mỗi Incheon gần đây thôi."
            }
          ],
          "quickQuiz": {
            "question": "Chọn câu sử dụng '밖에' ĐÚNG ngữ pháp:",
            "options": [
              "냉장고 안에 물밖에 없어요.",
              "편의점에서 우유밖에 샀어요.",
              "교실에 학생이 열 명밖에 왔어요.",
              "시간이 조금밖에 있어요."
            ],
            "correct": 0,
            "explanation": "'N밖에' bắt buộc phải đi với từ phủ định '없다' (Không có gì ngoài nước / Chỉ có mỗi nước). Các câu khác dùng khẳng định (샀어요, 왔어요, 있어요) là sai ngữ pháp."
          }
        }
      ],
      "vocabulary": [
        {
          "category": "인터넷 쇼핑 & 결제 (Mua sắm trực tuyến & Thanh toán)",
          "words": [
            {
              "ko": "할인",
              "hanja": "割引 (Cát Dẫn)",
              "en": "discount",
              "vi": "sự giảm giá, chiết khấu",
              "examples": [
                {
                  "ko": "신규 회원으로 가입하면 전 품목 10% 추가 할인을 받을 수 있습니다.",
                  "vi": "Nếu đăng ký thành viên mới, bạn sẽ được giảm giá thêm 10% cho toàn bộ sản phẩm."
                },
                {
                  "ko": "연말 세일 기간에는 최대 50%까지 대폭 할인해서 팔아요.",
                  "vi": "Trong đợt xả hàng cuối năm, người ta giảm giá cực mạnh lên tới 50%."
                }
              ],
              "syn": "세일, 디스카운트",
              "ant": "인상 (tăng giá), 할증"
            },
            {
              "ko": "배송비",
              "hanja": "配送費 (Phối Tống Phí)",
              "en": "shipping fee",
              "vi": "phí giao hàng, tiền ship",
              "examples": [
                {
                  "ko": "3만 원 이상 구매하시면 전국 어디나 배송비가 무료입니다.",
                  "vi": "Nếu mua đơn hàng từ 30.000 won trở lên, bạn sẽ được miễn phí giao hàng trên toàn quốc."
                },
                {
                  "ko": "물건 가격은 싼데 배송비가 너무 비싸서 구매를 망설였어요.",
                  "vi": "Giá món đồ thì rẻ mà phí ship đắt quá khiến tôi ngần ngại không muốn mua."
                }
              ],
              "syn": "택배비, 운송비",
              "ant": "무료 배송"
            },
            {
              "ko": "장바구니",
              "hanja": "Thuần Hàn",
              "en": "shopping cart",
              "vi": "giỏ hàng (trên web hoặc siêu thị)",
              "examples": [
                {
                  "ko": "마음에 드는 상품을 일단 장바구니에 넣어 두고 나중에 비교해 보세요.",
                  "vi": "Trước mắt bạn hãy cứ cho những món đồ ưng ý vào giỏ hàng rồi sau đó so sánh lại nhé."
                },
                {
                  "ko": "장바구니에 담긴 물건들의 총금액을 확인하고 결제를 진행했습니다.",
                  "vi": "Tôi đã kiểm tra tổng số tiền của các mặt hàng trong giỏ rồi tiến hành thanh toán."
                }
              ],
              "syn": "쇼핑카트",
              "ant": ""
            },
            {
              "ko": "구매하다",
              "hanja": "購買 (Cấu Mãi)",
              "en": "to purchase",
              "vi": "mua, mua sắm",
              "examples": [
                {
                  "ko": "온라인 쇼핑몰에서 상품평을 꼼꼼히 읽고 나서 가방을 구매했어요.",
                  "vi": "Sau khi đọc kỹ phần đánh giá sản phẩm trên trang mua sắm, tôi mới quyết định mua chiếc túi xách."
                },
                {
                  "ko": "직접 매장에 가지 않고 스마트폰 앱으로 손쉽게 식료품을 구매할 수 있습니다.",
                  "vi": "Không cần đến tận cửa hàng, bạn vẫn có thể mua thực phẩm dễ dàng qua ứng dụng điện thoại."
                }
              ],
              "syn": "구입하다, 사다",
              "ant": "판매하다 (bán), 팔다"
            },
            {
              "ko": "결제하다",
              "hanja": "決濟 (Quyết Tế)",
              "en": "to pay",
              "vi": "thanh toán (tiền mặt, thẻ, ví điện tử)",
              "examples": [
                {
                  "ko": "신용카드로 결제하면 무이자 할부 혜택을 받을 수 있어요.",
                  "vi": "Nếu thanh toán bằng thẻ tín dụng, bạn sẽ nhận được ưu đãi trả góp không lãi suất."
                },
                {
                  "ko": "간편 결제 서비스를 등록해 두면 비밀번호 하나로 바로 결제할 수 있습니다.",
                  "vi": "Nếu đăng ký dịch vụ thanh toán tiện lợi, bạn có thể thanh toán tức thì chỉ bằng một mật khẩu."
                }
              ],
              "syn": "계산하다, 돈을 치르다",
              "ant": ""
            },
            {
              "ko": "검색하다",
              "hanja": "檢索 (Kiểm Tác)",
              "en": "to search",
              "vi": "tìm kiếm, tra cứu thông tin",
              "examples": [
                {
                  "ko": "구매하기 전에 포털 사이트에서 최저가 상품을 먼저 검색해 보세요.",
                  "vi": "Trước khi mua, hãy thử tìm kiếm sản phẩm có mức giá rẻ nhất trên cổng thông tin trước nhé."
                },
                {
                  "ko": "상품 후기를 검색해 보니까 실제 사용자들의 만족도가 아주 높았어요.",
                  "vi": "Tra cứu các bài đánh giá sản phẩm, tôi thấy mức độ hài lòng của người dùng thực tế rất cao."
                }
              ],
              "syn": "찾아보다, 조회하다",
              "ant": ""
            },
            {
              "ko": "용돈",
              "hanja": "用 (Dụng) + 돈",
              "en": "allowance, pocket money",
              "vi": "tiền tiêu vặt",
              "examples": [
                {
                  "ko": "누나가 필요한 거 있으면 사라고 하면서 넉넉하게 용돈을 주었어요.",
                  "vi": "Chị gái bảo nếu có gì cần mua thì cứ mua đi và cho tôi một khoản tiền tiêu vặt xông xênh."
                },
                {
                  "ko": "매달 받는 용돈을 아껴 써서 부모님 생신 선물을 마련했습니다.",
                  "vi": "Tôi chắt chiu dành dụm tiền tiêu vặt hàng tháng để chuẩn bị quà sinh nhật cho bố mẹ."
                }
              ],
              "syn": "체재비",
              "ant": ""
            },
            {
              "ko": "이어폰",
              "hanja": "Gốc tiếng Anh (Earphones)",
              "en": "earphones",
              "vi": "tai nghe",
              "examples": [
                {
                  "ko": "지하철에서 음악을 듣거나 동영상 강의를 보려면 무선 이어폰이 필수예요.",
                  "vi": "Để nghe nhạc hay xem bài giảng video trên tàu điện ngầm thì tai nghe không dây là vật bất ly thân."
                },
                {
                  "ko": "새로 산 이어폰은 주변 소음을 잘 차단해 줘서 공부할 때 아주 유용해요.",
                  "vi": "Chiếc tai nghe mới mua chống ồn xung quanh rất tốt nên cực kỳ hữu ích khi học bài."
                }
              ],
              "syn": "헤드폰, 이어셋",
              "ant": ""
            },
            {
              "ko": "비교하다",
              "hanja": "比較 (Bỉ Khảo)",
              "en": "to compare",
              "vi": "so sánh, đối chiếu",
              "examples": [
                {
                  "ko": "물건을 살 때는 여러 쇼핑몰의 가격과 품질을 꼼꼼하게 비교해 보고 사야 낭비하지 않아요.",
                  "vi": "Khi mua đồ phải so sánh kỹ lưỡng giá cả và chất lượng giữa nhiều trang mua sắm thì mới không bị lãng phí."
                },
                {
                  "ko": "화면 크기와 배터리 성능을 비교한 끝에 이 모델로 결정했습니다.",
                  "vi": "Sau khi so sánh kích thước màn hình và dung lượng pin, tôi đã chốt chọn mẫu máy này."
                }
              ],
              "syn": "대조하다, 견주다",
              "ant": ""
            },
            {
              "ko": "상품평",
              "hanja": "商品評 (Thương Phẩm Bình)",
              "en": "product review",
              "vi": "đánh giá sản phẩm, nhận xét khách hàng",
              "examples": [
                {
                  "ko": "인터넷 쇼핑을 할 때는 사진만 믿지 말고 실제 구매자들의 상품평을 꼭 읽어 보세요.",
                  "vi": "Khi mua sắm trên mạng, đừng chỉ tin vào hình ảnh quảng cáo mà hãy đọc kỹ đánh giá của người mua thực tế."
                },
                {
                  "ko": "배송이 빠르고 품질이 좋다는 상품평이 많아서 믿고 주문했어요.",
                  "vi": "Có rất nhiều nhận xét khen giao hàng nhanh và chất lượng tốt nên tôi rất an tâm đặt mua."
                }
              ],
              "syn": "사용 후기, 리뷰",
              "ant": ""
            },
            {
              "ko": "상담",
              "hanja": "相談 (Tương Đàm)",
              "en": "consultation",
              "vi": "tư vấn, trao đổi giải đáp thắc mắc",
              "examples": [
                {
                  "ko": "제품 하자로 인해 반품을 원하시면 1:1 고객 상담 게시판에 글을 남겨 주세요.",
                  "vi": "Nếu muốn đổi trả do lỗi sản phẩm, quý khách vui lòng để lại lời nhắn trên bảng tư vấn khách hàng 1:1."
                },
                {
                  "ko": "사이즈 선택이 어려울 때는 고객센터 상담원과 실시간 상담을 받아 보세요.",
                  "vi": "Những khi khó chọn size quần áo, bạn hãy thử nhận tư vấn trực tiếp với nhân viên chăm sóc khách hàng."
                }
              ],
              "syn": "문의, 자문",
              "ant": ""
            },
            {
              "ko": "작성자",
              "hanja": "作成者 (Tác Thành Giả)",
              "en": "writer, author",
              "vi": "người viết, người tạo bài đăng",
              "examples": [
                {
                  "ko": "게시판의 글을 수정하거나 삭제하려면 작성자 본인의 비밀번호가 필요합니다.",
                  "vi": "Muốn sửa đổi hoặc xóa bài viết trên bảng tin thì cần có mật khẩu của chính người viết."
                },
                {
                  "ko": "작성자의 이메일 주소로 교환 및 반품 절차 안내문이 발송되었습니다.",
                  "vi": "Bản hướng dẫn quy trình đổi trả hàng đã được gửi tới hòm thư điện tử của người viết bài."
                }
              ],
              "syn": "글쓴이",
              "ant": ""
            },
            {
              "ko": "답변",
              "hanja": "答辯 (Đáp Biện)",
              "en": "response, answer",
              "vi": "câu trả lời, phản hồi giải đáp",
              "examples": [
                {
                  "ko": "문의하신 내용에 대해 담당 부서에서 확인 후 빠른 답변을 드릴 예정입니다.",
                  "vi": "Bộ phận phụ trách sẽ kiểm tra nội dung quý khách hỏi và phản hồi giải đáp trong thời gian sớm nhất."
                },
                {
                  "ko": "고객센터의 친절하고 정확한 답변 덕분에 교환 절차를 쉽게 마쳤어요.",
                  "vi": "Nhờ câu trả lời tận tình và chính xác của trung tâm khách hàng mà tôi đã hoàn tất thủ tục đổi hàng một cách dễ dàng."
                }
              ],
              "syn": "대답, 응답",
              "ant": "질문 (câu hỏi), 문의"
            }
          ]
        },
        {
          "category": "소비 생활 & 쇼핑 습관 (Đời sống tiêu dùng & Thói quen mua sắm)",
          "words": [
            {
              "ko": "교환하다",
              "hanja": "交換 (Giao Hoán)",
              "en": "to exchange",
              "vi": "đổi hàng, đổi sang sản phẩm khác",
              "examples": [
                {
                  "ko": "사이즈가 생각보다 작아서 영수증을 챙겨 매장에 가서 한 치수 큰 옷으로 교환했어요.",
                  "vi": "Kích cỡ nhỏ hơn tôi nghĩ nên tôi đã mang theo hóa đơn ra cửa hàng để đổi lấy cỡ to hơn một số."
                },
                {
                  "ko": "구입 후 7일 이내에 제품에 하자가 있는 경우 무상으로 교환이 가능합니다.",
                  "vi": "Trong vòng 7 ngày kể từ khi mua, nếu sản phẩm có lỗi bạn sẽ được đổi mới miễn phí."
                }
              ],
              "syn": "바꾸다",
              "ant": ""
            },
            {
              "ko": "환불하다",
              "hanja": "還拂 (Hoàn Phất)",
              "en": "to refund",
              "vi": "hoàn tiền, trả lại tiền",
              "examples": [
                {
                  "ko": "주문한 물건이 품절되는 바람에 전액 환불받았습니다.",
                  "vi": "Vì món hàng đã đặt bị hết sạch nên tôi đã được hoàn lại toàn bộ số tiền."
                },
                {
                  "ko": "단순 변심으로 인한 환불은 결제 취소까지 며칠 시간이 걸릴 수 있어요.",
                  "vi": "Hoàn tiền do đổi ý thông thường có thể mất vài ngày để hủy giao dịch thanh toán."
                }
              ],
              "syn": "돈을 돌려받다",
              "ant": ""
            },
            {
              "ko": "반품하다",
              "hanja": "返品 (Phản Phẩm)",
              "en": "to return a product",
              "vi": "trả hàng, gửi trả lại sản phẩm",
              "examples": [
                {
                  "ko": "인터넷 화면에서 본 색상과 실제 색상이 너무 달라서 반품하기로 결심했어요.",
                  "vi": "Màu sắc thực tế quá khác so với màu nhìn trên màn hình nên tôi đã quyết định trả lại hàng."
                },
                {
                  "ko": "제품 상자를 뜯지 않은 상태여야만 반품 접수가 정상 처리됩니다.",
                  "vi": "Sản phẩm phải còn nguyên đai nguyên kiện chưa bóc hộp thì mới được xử lý trả hàng bình thường."
                }
              ],
              "syn": "물건을 물려주다",
              "ant": ""
            },
            {
              "ko": "낭비하다",
              "hanja": "浪費 (Lãng Phí)",
              "en": "to waste",
              "vi": "lãng phí, hoang phí tiền của / thời gian",
              "examples": [
                {
                  "ko": "비슷한 옷이 집에 여러 벌 있는데 또 사는 것은 명백한 돈 낭비입니다.",
                  "vi": "Ở nhà đã có mấy bộ quần áo tương tự rồi mà lại mua thêm thì rõ ràng là lãng phí tiền bạc."
                },
                {
                  "ko": "세일이라고 해서 불필요한 물건을 마구 사들이면 소중한 자원을 낭비하게 됩니다.",
                  "vi": "Cứ thấy giảm giá là mua sắm vô tội vạ những thứ không cần thiết thì sẽ gây lãng phí tài nguyên quý giá."
                }
              ],
              "syn": "허비하다, 탕진하다",
              "ant": "절약하다 (tiết kiệm), 아끼다"
            },
            {
              "ko": "아끼다",
              "hanja": "Thuần Hàn",
              "en": "to save, conserve",
              "vi": "tiết kiệm, dành dụm, nâng niu gìn giữ",
              "examples": [
                {
                  "ko": "다음 달에 이사를 가야 하니까 당분간 외식을 줄이고 돈을 아껴야 해요.",
                  "vi": "Tháng sau phải chuyển nhà rồi nên tạm thời tôi phải bớt ăn ngoài và tiết kiệm tiền nong."
                },
                {
                  "ko": "어릴 때부터 물건을 소중히 아껴 쓰는 습관을 기르는 것이 중요합니다.",
                  "vi": "Việc rèn luyện thói quen biết nâng niu gìn giữ đồ đạc từ thuở ấu thơ là vô cùng quan trọng."
                }
              ],
              "syn": "절약하다, 모으다",
              "ant": "낭비하다, 헤프게 쓰다"
            },
            {
              "ko": "충동구매",
              "hanja": "衝動購買 (Xung Động Cấu Mãi)",
              "en": "impulse purchase",
              "vi": "mua sắm bốc đồng, mua theo cảm tính",
              "examples": [
                {
                  "ko": "할인 문구에 현혹되어 계획에 없던 물건을 사는 충동구매를 조심해야 합니다.",
                  "vi": "Phải cẩn thận trước những màn mua sắm bốc đồng ngoài kế hoạch chỉ vì bị mê hoặc bởi biển hiệu giảm giá."
                },
                {
                  "ko": "쇼핑하러 가기 전에 꼭 필요한 물품 목록을 미리 메모해 가면 충동구매를 막을 수 있어요.",
                  "vi": "Nếu ghi chép sẵn danh sách những thứ thực sự cần trước khi đi mua sắm, bạn sẽ ngăn được thói quen mua bốc đồng."
                }
              ],
              "syn": "지름신 (tiếng lóng mua sắm)",
              "ant": "계획 소비 (tiêu dùng có kế hoạch)"
            },
            {
              "ko": "원피스",
              "hanja": "Gốc tiếng Anh (One-piece)",
              "en": "one-piece dress",
              "vi": "váy liền thân, đầm",
              "examples": [
                {
                  "ko": "친구 결혼식에 입고 갈 단정하고 우아한 원피스를 한 벌 장만했어요.",
                  "vi": "Tôi đã sắm một chiếc đầm liền trang nhã và thanh lịch để mặc đi dự đám cưới bạn thân."
                },
                {
                  "ko": "여름철에는 통풍이 잘되고 시원한 린넨 원피스가 제일 인기가 많아요.",
                  "vi": "Vào mùa hè, những chiếc đầm vải lanh thoáng mát và thông thoáng khí luôn là món đồ ăn khách nhất."
                }
              ],
              "syn": "드레스",
              "ant": "투피스 (áo váy rời)"
            },
            {
              "ko": "체크무늬",
              "hanja": "Check + 무늬",
              "en": "checkered pattern",
              "vi": "họa tiết kẻ ca-rô",
              "examples": [
                {
                  "ko": "캐주얼한 느낌을 주는 체크무늬 셔츠는 청바지와 아주 잘 어울려요.",
                  "vi": "Những chiếc áo sơ mi họa tiết kẻ ca-rô mang phong cách trẻ trung năng động rất hợp khi mặc với quần bò."
                },
                {
                  "ko": "가을이 되면 클래식한 체크무늬 코트가 유행하기 시작합니다.",
                  "vi": "Mỗi độ thu về, những chiếc áo khoác họa tiết kẻ ca-rô cổ điển lại bắt đầu lên ngôi thành xu hướng."
                }
              ],
              "syn": "격자무늬",
              "ant": "민무늬 (vải trơn)"
            },
            {
              "ko": "끈",
              "hanja": "Thuần Hàn",
              "en": "strap, string",
              "vi": "quai xách, dây đeo, sợi dây",
              "examples": [
                {
                  "ko": "가방 끈의 길이가 너무 짧아서 어깨에 멨을 때 몹시 불편했어요.",
                  "vi": "Dây đeo của chiếc túi xách quá ngắn nên khi đeo lên vai tôi thấy vô cùng khó chịu."
                },
                {
                  "ko": "운동화 끈이 풀리면 넘어질 수 있으니 단단하게 묶으세요.",
                  "vi": "Dây giày thể thao mà tuột ra là dễ bị ngã lắm đấy nên bạn hãy buộc cho thật chặt vào nhé."
                }
              ],
              "syn": "줄, 띠",
              "ant": ""
            },
            {
              "ko": "영수증",
              "hanja": "領收證 (Lãnh Thu Chứng)",
              "en": "receipt",
              "vi": "hóa đơn, biên lai thu tiền",
              "examples": [
                {
                  "ko": "물건을 교환하거나 환불받으려면 결제 당시 발급받은 영수증을 반드시 지참해야 합니다.",
                  "vi": "Muốn đổi hoặc hoàn lại tiền sản phẩm, quý khách bắt buộc phải mang theo hóa đơn được cấp lúc thanh toán."
                },
                {
                  "ko": "종이 영수증 대신 환경 보호를 위해 스마트폰 전자 영수증을 신청했어요.",
                  "vi": "Thay vì lấy hóa đơn giấy, tôi đã đăng ký nhận hóa đơn điện tử trên điện thoại để bảo vệ môi trường."
                }
              ],
              "syn": "계산서, 전표",
              "ant": ""
            },
            {
              "ko": "벌",
              "hanja": "Thuần Hàn (Lượng từ)",
              "en": "unit noun for clothes",
              "vi": "bộ, chiếc (lượng từ dùng cho quần áo)",
              "examples": [
                {
                  "ko": "면접을 볼 때 입을 정장 한 벌을 새로 맞추려고 백화점에 들렀습니다.",
                  "vi": "Tôi đã ghé trung tâm thương mại để may đo một bộ âu phục mới chuẩn bị đi phỏng vấn xin việc."
                },
                {
                  "ko": "옷장에 옷이 수십 벌이나 걸려 있는데도 막상 외출할 때 입을 옷이 없어요.",
                  "vi": "Dù trong tủ treo đến cả mấy chục bộ quần áo nhưng cứ hễ chuẩn bị đi ra ngoài là lại thấy chẳng có gì để mặc."
                }
              ],
              "syn": "착 (着)",
              "ant": ""
            }
          ]
        },
        {
          "category": "Đọc hiểu & Biểu hiện TOPIK II (읽고 쓰기 & 고급 확장)",
          "words": [
            {
              "ko": "과소비하다",
              "hanja": "過消費 (Quá Tiêu Phí)",
              "en": "to overspend",
              "vi": "tiêu dùng quá độ, vung tay quá trán",
              "examples": [
                {
                  "ko": "소득 수준을 고려하지 않고 무분별하게 신용카드를 긁는 과소비는 빚을 부르게 됩니다.",
                  "vi": "Thói quen tiêu xài quá độ quẹt thẻ tín dụng bừa bãi không màng mức thu nhập sẽ dẫn đến cảnh nợ nần."
                },
                {
                  "ko": "물가가 가파르게 오르는 시기일수록 과소비를 줄이고 합리적으로 지출해야 합니다.",
                  "vi": "Thời kỳ bão giá tăng vọt thì càng phải cắt giảm tiêu xài quá tay và chi tiêu sao cho hợp lý."
                }
              ],
              "syn": "낭비하다, 헤프게 쓰다",
              "ant": "절약하다, 알뜰하다"
            },
            {
              "ko": "알뜰하다",
              "hanja": "Thuần Hàn",
              "en": "to be frugal, thrifty",
              "vi": "tiết kiệm, vén khéo, chi tiêu thông minh",
              "examples": [
                {
                  "ko": "할인 쿠폰과 포인트를 알뜰하게 챙겨서 생활비를 크게 절약했습니다.",
                  "vi": "Nhờ chắt chiu tận dụng vén khéo các mã giảm giá và điểm thưởng tích lũy mà tôi đã tiết kiệm được khoản lớn chi phí sinh hoạt."
                },
                {
                  "ko": "알뜰한 살림꾼들은 불필요한 지출을 철저히 막고 가계부를 꼼꼼히 적습니다.",
                  "vi": "Những người nội trợ biết vén khéo luôn triệt để ngăn các khoản chi không cần thiết và ghi chép sổ chi tiêu cẩn thận."
                }
              ],
              "syn": "검소하다, 알뜰살뜰하다",
              "ant": "낭비가 심하다, 사치스럽다"
            },
            {
              "ko": "합리적인 소비",
              "hanja": "合理的 (Hợp Lý Đích) + 消費",
              "en": "rational consumption",
              "vi": "tiêu dùng hợp lý, mua sắm thông thái",
              "examples": [
                {
                  "ko": "자신의 소득 범위 내에서 꼭 필요한 물건만을 선별해 구매하는 것이 합리적인 소비입니다.",
                  "vi": "Việc chỉ chọn mua những món đồ thực sự cần thiết trong phạm vi thu nhập của bản thân chính là tiêu dùng hợp lý."
                },
                {
                  "ko": "가격 대비 품질과 활용도를 꼼꼼히 따져 보는 것은 합리적인 소비 습관의 첫걸음입니다.",
                  "vi": "So sánh cẩn thận chất lượng và tính ứng dụng tương xứng với giá tiền là bước đầu của thói quen tiêu dùng thông thái."
                }
              ],
              "syn": "현명한 지출",
              "ant": "충동구매, 과소비"
            },
            {
              "ko": "가성비",
              "hanja": "價性比 (Giá Tính Tỷ)",
              "en": "cost-effectiveness",
              "vi": "tỷ lệ chất lượng trên giá tiền (ngon-bổ-rẻ, p/p)",
              "examples": [
                {
                  "ko": "이 노트북은 가격은 저렴하지만 성능이 뛰어나서 학생들 사이에서 가성비 최고로 꼽힙니다.",
                  "vi": "Chiếc máy tính xách tay này giá cả rất phải chăng nhưng cấu hình mạnh mẽ nên được sinh viên tôn là số một về độ ngon-bổ-rẻ."
                },
                {
                  "ko": "브랜드 네임보다는 가성비를 꼼꼼하게 따지는 실속파 소비자들이 늘고 있어요.",
                  "vi": "Ngày càng có nhiều người tiêu dùng thông thái ưu tiên chọn đồ ngon-bổ-rẻ thay vì chạy theo tên tuổi thương hiệu."
                }
              ],
              "syn": "가격 대비 성능",
              "ant": ""
            },
            {
              "ko": "배보다 배꼽이 더 크다",
              "hanja": "Tục ngữ tiếng Hàn (속담)",
              "en": "the belly button is bigger than the belly",
              "vi": "Tiền gà quá tiền thóc / Phụ phí đắt hơn tiền gốc",
              "examples": [
                {
                  "ko": "천 원짜리 물건 하나 사는데 배송비가 3천 원이라니 '배보다 배꼽이 더 크다'는 말이 딱 맞네요.",
                  "vi": "Mua món đồ có một nghìn won mà tiền ship mất tận ba nghìn won thì đúng là cảnh 'tiền gà quá tiền thóc'."
                },
                {
                  "ko": "수리 비용이 새 제품 가격보다 더 많이 나와서 배보다 배꼽이 더 큰 격이었어요.",
                  "vi": "Chi phí sửa chữa thậm chí còn đắt hơn cả tiền mua máy mới, đúng thật là tiền gà quá tiền thóc."
                }
              ],
              "syn": "주객전도 (Chủ khách điên đảo)",
              "ant": ""
            },
            {
              "ko": "싼 게 비지떡",
              "hanja": "Tục ngữ tiếng Hàn (속담)",
              "en": "you get what you pay for",
              "vi": "Của rẻ là của ôi / Tiền nào của nấy",
              "examples": [
                {
                  "ko": "길거리에서 싸다고 산 이어폰이 이틀 만에 고장 났어요. 역시 '싼 게 비지떡'인가 봐요.",
                  "vi": "Chiếc tai nghe mua rẻ ngoài vỉa hè dùng có hai hôm đã tậm tịt hỏng, đúng là 'của rẻ là của ôi'."
                },
                {
                  "ko": "너무 싼 물건만 고집하기보다는 오랫동안 튼튼하게 쓸 수 있는 질 좋은 제품을 골라야 합니다.",
                  "vi": "Thay vì cứ khư khư ham đồ quá rẻ tiền, ta nên chọn sản phẩm chất lượng tốt để có thể sử dụng bền lâu."
                }
              ],
              "syn": "싸구려 물건",
              "ant": "값어치를 하다 (đáng đồng tiền bát gạo)"
            },
            {
              "ko": "티끌 모아 태산",
              "hanja": "Tục ngữ tiếng Hàn (속담)",
              "en": "dust gathered makes a great mountain",
              "vi": "Tích tiểu thành đại / Góp gió thành bão",
              "examples": [
                {
                  "ko": "매일 커피 한 잔 값을 아껴 저축했더니 제법 큰돈이 모였어요. '티끌 모아 태산'입니다.",
                  "vi": "Mỗi ngày bớt đi một ly cà phê để bỏ ống heo thế mà cũng gom được khoản tiền khá, đúng là 'tích tiểu thành đại'."
                },
                {
                  "ko": "작은 푼돈이라도 가볍게 여기지 말고 알뜰하게 모으는 습관을 들이세요.",
                  "vi": "Đừng xem nhẹ những đồng tiền lẻ mà hãy rèn thói quen tích cóp chắt chiu từng chút một."
                }
              ],
              "syn": "적소성대 (積小成大)",
              "ant": ""
            },
            {
              "ko": "지갑을 열다",
              "hanja": "Quán dụng ngữ (TOPIK)",
              "en": "to open one's wallet",
              "vi": "mở hầu bao, chi tiền, chịu rút tiền túi",
              "examples": [
                {
                  "ko": "소비자들의 지갑을 열기 위해 기업들은 파격적인 할인 프로모션을 기획합니다.",
                  "vi": "Để khiến người tiêu dùng chịu mở hầu bao, các doanh nghiệp đã lên kế hoạch cho những đợt khuyến mãi giảm giá chấn động."
                },
                {
                  "ko": "불경기가 지속되면서 서민들이 꼭 필요한 생필품 외에는 지갑을 잘 열지 않아요.",
                  "vi": "Khi kinh tế suy thoái kéo dài, người dân bình dân rất hiếm khi chịu rút hầu bao ngoại trừ những nhu yếu phẩm thực sự cấp thiết."
                }
              ],
              "syn": "돈을 쓰다, 소비하다",
              "ant": "지갑을 닫다 (thắt lưng buộc bụng)"
            },
            {
              "ko": "주머니 사정이 가볍다",
              "hanja": "Quán dụng ngữ (TOPIK)",
              "en": "one's pockets are light",
              "vi": "hầu bao eo hẹp, túi tiền cạn kiệt, cháy túi",
              "examples": [
                {
                  "ko": "월말이라 주머니 사정이 가벼워져서 친구들과 비싼 식당에 가지 못했어요.",
                  "vi": "Vì cuối tháng túi tiền đã cạn kiệt nên tôi không thể đi ăn nhà hàng sang trọng cùng bạn bè."
                },
                {
                  "ko": "학생들의 가벼운 주머니 사정을 고려해 저렴하고 푸짐한 백반을 파는 식당이 인기입니다.",
                  "vi": "Các quán ăn thấu hiểu túi tiền eo hẹp của sinh viên mà bán những suất cơm vừa rẻ vừa đầy đặn rất được ưa chuộng."
                }
              ],
              "syn": "돈이 부족하다, 지갑이 얇다",
              "ant": "주머니 사정이 넉넉하다"
            },
            {
              "ko": "눈 깜짝할 사이에",
              "hanja": "Quán dụng ngữ (TOPIK)",
              "en": "in the blink of an eye",
              "vi": "trong chớp mắt, thoắt một cái",
              "examples": [
                {
                  "ko": "인기 아이돌의 한정판 굿즈가 판매 개시와 동시에 눈 깜짝할 사이에 매진되었습니다.",
                  "vi": "Món đồ lưu niệm phiên bản giới hạn của thần tượng vừa mở bán là thoắt một cái đã hết veo trong chớp mắt."
                },
                {
                  "ko": "월급날이 지나자마자 카드 대금이 빠져나가서 눈 깜짝할 사이에 잔고가 바닥났어요.",
                  "vi": "Vừa qua ngày nhận lương là tiền thẻ trừ vèo một phát, tài khoản cạn sạch trong chớp mắt."
                }
              ],
              "syn": "순식간에, 찰나에",
              "ant": ""
            }
          ]
        }
      ],
      "dialogues": [
        {
          "id": "d1",
          "title": "Đoạn thoại 1: Mua tai nghe qua mạng & So sánh giá (1과 말하기)",
          "situation": "Eva thấy Yangyang nét mặt vui vẻ rạng rỡ nên bắt chuyện. Yangyang khoe được chị gái cho tiền tiêu vặt dặn mua đồ cần thiết, và Yangyang định lên mạng so sánh giá để mua tai nghe yêu thích.",
          "turns": [
            {
              "speaker": "에바",
              "ko": "양양 씨, 얼굴이 아주 밝아 보여요. 무슨 좋은 일 있어요?",
              "vi": "Yangyang ơi, trông nét mặt bạn rạng rỡ thế. Có chuyện gì vui à?"
            },
            {
              "speaker": "양양",
              "ko": "네! 누나가 한국에 와서 필요한 거 있으면 사라고 하면서 넉넉하게 용돈을 줬어요.",
              "vi": "Vâng! Chị gái bảo em sang Hàn Quốc nếu có thứ gì cần thì cứ mua đi và cho em một khoản tiền tiêu vặt xông xênh."
            },
            {
              "speaker": "에바",
              "ko": "우와, 정말 좋겠어요! 그런데 그 돈으로 뭘 제일 사고 싶어요?",
              "vi": "Oa, thích thế còn gì bằng! Mà với số tiền đó em muốn mua món gì nhất nào?"
            },
            {
              "speaker": "양양",
              "ko": "무선 이어폰 사려고요.",
              "vi": "Em định mua tai nghe không dây ạ."
            },
            {
              "speaker": "에바",
              "ko": "이어폰요? 기존에 쓰던 게 고장 났어요?",
              "vi": "Tai nghe á? Cái cũ em đang dùng bị hỏng rồi à?"
            },
            {
              "speaker": "양양",
              "ko": "네. 그리고 제가 노이즈 캔슬링 기능이 있는 이어폰을 얼마나 사고 싶었는데요! 인터넷 쇼핑몰에서 가격을 꼼꼼히 비교해 보고 살 거예요.",
              "vi": "Vâng ạ. Với cả em ao ước có một chiếc tai nghe chống ồn biết bao nhiêu! Em sẽ lên các trang thương mại điện tử so sánh giá thật kỹ rồi mới chốt mua."
            },
            {
              "speaker": "에바",
              "ko": "좋은 생각이에요. 가격만 비교하지 말고 결제하기 전에 다른 구매자들의 상품평도 꼭 읽어 보면 좋아요.",
              "vi": "Ý kiến hay đấy. Cơ mà đừng chỉ so sánh giá không thôi, trước khi thanh toán em nhớ đọc kỹ cả đánh giá của những người mua trước nữa nhé."
            }
          ],
          "notes": "Cấu trúc '얼마나 사고 싶었는데요' diễn tả khát khao mãnh liệt trong quá khứ một cách đầy biểu cảm.",
          "comprehensionQuiz": [
            {
              "question": "양양이 용돈으로 사고 싶어 하는 물건은 무엇입니까?",
              "options": [
                "이어폰",
                "노트북",
                "가방",
                "원피스"
              ],
              "correct": 0,
              "explanation": "양양은 '무선 이어폰 사려고요'라고 명확히 대답했습니다."
            },
            {
              "question": "에바가 양양에게 상품을 구매하기 전에 권한 조언은 무엇입니까?",
              "options": [
                "구매하기 전에 상품평을 꼼꼼히 읽어 보라.",
                "백화점에 직접 가서 정가로 구매하라.",
                "돈을 쓰지 말고 은행에 전부 저축하라.",
                "누나에게 먼저 허락을 다시 받아라."
              ],
              "correct": 0,
              "explanation": "에바는 '가격만 비교하지 말고 결제하기 전에 상품평도 꼭 읽어 보면 좋아요'라고 조언했습니다."
            }
          ]
        },
        {
          "id": "d2",
          "title": "Đoạn thoại 2: Ngắm váy trên tivi & Lời khuyên chống mua sắm bốc đồng (2과 말하기)",
          "situation": "Jiwoo và Lauren cùng xem chương trình thời trang trên tivi trong phòng khách. Jiwoo định mua thêm chiếc đầm mới nhưng Lauren đã can ngăn và đưa ra lời khuyên thiết thực để tiết kiệm tiền chuyển nhà.",
          "turns": [
            {
              "speaker": "지우",
              "ko": "로렌, 저 화면에 나오는 원피스 어때? 디자인이 참 세련됐다! 하나 살까?",
              "vi": "Lauren ơi, chiếc đầm liền chiếu trên màn hình kia cậu thấy thế nào? Thiết kế thanh lịch quá chừng! Hay mình mua một chiếc nhỉ?"
            },
            {
              "speaker": "로렌",
              "ko": "와, 정말 예쁘다! 색감도 아주 화사하고. 그런데 너 저런 체크무늬 디자인 이미 있지 않아?",
              "vi": "Oa, đẹp thật đấy! Màu sắc cũng tươi tắn nữa. Cơ mà chẳng phải cậu đã có chiếc đầm họa tiết kẻ ca-rô như thế rồi sao?"
            },
            {
              "speaker": "지우",
              "ko": "응, 비슷한 게 있긴 하지만 까만색밖에 없어. 저건 밝은 베이지색이잖아.",
              "vi": "Ừ, mình có chiếc tương tự nhưng chỉ có mỗi màu đen thôi. Chiếc kia là màu be sáng mà."
            },
            {
              "speaker": "로렌",
              "ko": "그래도 이미 비슷한 옷이 있는데 또 사는 건 낭비인 것 같아. 옷장에 옷이 가득하잖아.",
              "vi": "Nhưng mà đã có đồ tương tự rồi mà lại mua tiếp thì lãng phí lắm. Tủ quần áo của cậu đã chật ních rồi mà."
            },
            {
              "speaker": "지우",
              "ko": "듣고 보니 그렇네. 다음 달에 큰 원룸으로 이사해야 하니까 돈을 좀 아끼는 게 좋겠지?",
              "vi": "Cậu nói nghe cũng có lý. Tháng sau mình phải chuyển sang căn phòng lớn hơn nên việc tiết kiệm tiền nong là đúng đắn nhỉ?"
            },
            {
              "speaker": "로렌",
              "ko": "응, 맞아! 이사하면 보증금에 가구까지 돈 쓸 일이 얼마나 많은데. 그러니까 충동구매 하지 마.",
              "vi": "Ừ, đúng thế đấy! Chuyển nhà phát sinh bao nhiêu khoản từ tiền cọc đến sắm sửa đồ đạc, tốn kém biết bao nhiêu. Thế nên đừng có mua sắm bốc đồng theo cảm tính nhé."
            }
          ],
          "notes": "Lauren sử dụng cụm '돈 쓸 일이 얼마나 많은데' kết hợp '-는데' để cảnh báo một thực tế tốn kém hiển nhiên, khuyên bạn không nên '충동구매' (mua sắm bốc đồng).",
          "comprehensionQuiz": [
            {
              "question": "로렌이 지우의 원피스 구매를 반대한 주된 이유는 무엇입니까?",
              "options": [
                "이미 비슷한 옷이 있고 다음 달에 이사해야 해서",
                "원피스의 색깔이 지우에게 전혀 어울리지 않아서",
                "옷의 가격이 백만 원이 넘을 정도로 너무 비싸서",
                "해당 쇼핑몰의 배송 기간이 너무 오래 걸려서"
              ],
              "correct": 0,
              "explanation": "로렌은 비슷한 디자인이 이미 있고 다음 달 이사할 때 돈 쓸 일이 많으므로 낭비이자 충동구매라고 말했습니다."
            },
            {
              "question": "지우가 가지고 있는 옷의 색상은 무엇입니까?",
              "options": [
                "까만색밖에 없다.",
                "하얀색과 베이지색이 있다.",
                "체크무늬가 전혀 없다.",
                "밝은 분홍색만 있다."
              ],
              "correct": 0,
              "explanation": "지우는 '비슷한 게 있긴 하지만 까만색밖에 없어'라고 말했습니다."
            }
          ]
        }
      ],
      "speaking": {
        "title": "쇼핑 습관 조언하기 & 충동구매 방지하기",
        "topic": "Đưa ra lời khuyên về thói quen mua sắm thông thái và ngăn chặn hành vi mua sắm bốc đồng",
        "prompt": "Hãy tưởng tượng bạn của bạn đang chuẩn bị mua một món đồ đắt tiền (quần áo, điện thoại, máy tính) theo cảm tính chỉ vì thấy đang giảm giá. Bạn hãy đưa ra lời khuyên giúp bạn mình cân nhắc kỹ lưỡng, sử dụng các cấu trúc: 'V-(으)라고 하다 / 하지 말라고 하다', '얼마나 A/V-(으)ㄴ/는데요', và 'N밖에'.",
        "guide": [
          "Bước 1: Nêu tình huống người bạn đang bị lôi cuốn bởi giảm giá hoặc vẻ bề ngoài (세일 문구에 현혹되다).",
          "Bước 2: Sử dụng '얼마나 -는데요' để nhắc nhở việc kiếm tiền và chi tiêu vất vả, khó khăn biết bao.",
          "Bước 3: Dùng 'N밖에 없다' để chỉ ra tài chính hiện tại còn hạn hẹp hoặc đồ ở nhà vẫn còn dùng tốt.",
          "Bước 4: Sử dụng '-지 말라고 하다' để đúc kết lời khuyên chân thành ngăn bạn mua sắm bốc đồng (충동구매를 하지 말라고 조언하다)."
        ],
        "sample": "친구야, 저 가방이 50% 세일 중이라서 눈길이 가는 건 충분히 이해해. 디자인도 얼마나 세련됐는데! 하지만 너 지난달에도 비슷한 크기의 가방을 샀잖아. 지금 네 통장 잔고를 확인해 봐. 이번 달 생활비가 10만 원밖에 안 남았어.\\n\\n부모님께서도 늘 계획에 없는 충동구매는 절대 하지 말라고 말씀하셨잖아. 돈을 모으는 게 얼마나 힘든데 그렇게 순간적인 기분으로 쓰면 안 돼. 일단 장바구니에 담아 두고 일주일 동안 꼭 필요한지 더 고민해 보자. 정말 필요하다면 다음 달에 사도 늦지 않아!"
      },
      "reading": {
        "title": "1:1 상담 게시판: 반품 및 교환 문의 (Bảng tư vấn 1:1: Khiếu nại đổi trả hàng)",
        "author": "Sách giáo trình I Love Korean 4 (Trang 56)",
        "passage": "[1:1 상담 게시판]\n제목: 반품/교환 문의\n작성자: 아딜라 (adl0723@seoul.net)\n\n안녕하세요?\n지난 수요일에 이 쇼핑몰에서 가방을 주문했는데 오늘 낮에 택배로 받았습니다.\n그런데 막상 상자를 열어 보니 컴퓨터 화면에서 본 것보다 색깔이 훨씬 어둡습니다. 그리고 가방에 달린 어깨끈도 너무 짧아서 어깨에 메면 몹시 불편합니다. 그래서 다른 상품으로 교환하거나 반품하고 싶습니다.\n제가 평일에는 아르바이트와 수업 때문에 바빠서 주말밖에 시간이 없는데, 택배 기사님이 주말에 방문해서 물건을 가져가실 수 있나요?\n그리고 구매할 때 배송비를 냈는데, 반품할 때에도 배송비를 또 내야 하나요? 만약 반품 배송비를 내야 한다면 계좌이체 외에 카드로도 결제할 수 있는지 궁금합니다.\n반품하는 구체적인 절차와 방법을 알려 주세요.\n빠른 답변 부탁드립니다.",
        "translation": "[Bảng tư vấn khách hàng 1:1]\nTiêu đề: Thắc mắc về việc đổi / trả sản phẩm\nNgười gửi: Adilah (adl0723@seoul.net)\n\nXin chào trung tâm chăm sóc khách hàng,\nVào thứ Tư tuần trước tôi có đặt mua một chiếc túi xách trên trang mua sắm của quý công ty và vừa nhận được bưu kiện vào trưa nay.\nThế nhưng khi mở hộp ra, màu sắc thực tế của chiếc túi lại tối hơn rất nhiều so với hình ảnh hiển thị trên màn hình máy tính. Thêm vào đó, phần dây quai gắn trên túi lại quá ngắn khiến cho việc đeo lên vai vô cùng bất tiện, khó chịu. Do vậy, tôi có nguyện vọng muốn đổi sang sản phẩm khác hoặc làm thủ tục gửi trả lại hàng.\nVào các ngày trong tuần tôi rất bận vì phải đi làm thêm và lên lớp nên tôi chỉ có thời gian rảnh vào mỗi dịp cuối tuần mà thôi. Liệu nhân viên bưu tá giao hàng có thể ghé qua lấy lại bưu phẩm vào cuối tuần được không?\nNgoài ra, lúc đặt mua tôi đã trả phí giao hàng rồi, vậy khi trả lại hàng tôi có phải chịu thêm tiền phí vận chuyển nữa không? Nếu bắt buộc phải nộp phí ship đổi trả thì ngoài chuyển khoản ngân hàng tôi có thể thanh toán bằng thẻ được không?\nRất mong quý công ty hướng dẫn chi tiết quy trình và cách thức hoàn trả sản phẩm.\nXin chân thành cảm ơn và mong sớm nhận được phản hồi.",
        "vocabList": [
          {
            "ko": "1:1 상담 게시판",
            "vi": "bảng tư vấn trực tuyến 1:1"
          },
          {
            "ko": "반품/교환 문의",
            "vi": "thắc mắc về việc đổi / trả hàng"
          },
          {
            "ko": "화면에서 본 것보다",
            "vi": "so với hình ảnh nhìn trên màn hình"
          },
          {
            "ko": "색깔이 어둡다",
            "vi": "màu sắc bị tối"
          },
          {
            "ko": "어깨끈이 짧다",
            "vi": "dây quai đeo vai bị ngắn"
          },
          {
            "ko": "주말밖에 시간이 없다",
            "vi": "chỉ có thời gian rảnh vào cuối tuần"
          },
          {
            "ko": "택배 기사님",
            "vi": "nhân viên bưu tá, tài xế giao hàng"
          },
          {
            "ko": "반품 배송비",
            "vi": "phí vận chuyển hoàn trả hàng"
          },
          {
            "ko": "구체적인 절차",
            "vi": "quy trình, thủ tục cụ thể"
          },
          {
            "ko": "빠른 답변 부탁드립니다",
            "vi": "kính mong sớm nhận được hồi âm"
          }
        ],
        "quiz": [
          {
            "id": "rq1",
            "question": "아딜라 씨가 1:1 상담 게시판에 이 글을 작성한 핵심 목적은 무엇입니까?",
            "options": [
              "주문한 가방의 색상과 끈 길이 문제로 반품/교환 방법을 문의하기 위해",
              "가방 배송이 너무 늦어져서 배송 지연에 대해 항의하기 위해",
              "추가로 신용카드를 발급받아 가방을 한 개 더 주문하기 위해",
              "쇼핑몰의 우수 고객으로 선정되어 감사 인사를 전하기 위해"
            ],
            "correct": 0,
            "explanation": "글쓴이는 화면에서 본 것보다 색상이 어둡고 어깨끈이 짧아 불편하다며 반품/교환 절차를 문의했습니다."
          },
          {
            "id": "rq2",
            "question": "본문의 내용과 일치하는 것은 무엇입니까?",
            "options": [
              "아딜라 씨는 평일에는 바빠서 주말에만 택배 수거를 희망한다.",
              "아딜라 씨는 가방을 구매할 때 배송비를 전혀 내지 않았다.",
              "가방의 실제 색상은 컴퓨터 화면에서 본 것보다 훨씬 밝았다.",
              "아딜라 씨는 반품 배송비를 반드시 현금으로만 내겠다고 했다."
            ],
            "correct": 0,
            "explanation": "아딜라는 '제가 평일에는 바빠서 주말밖에 시간이 없는데 주말에 가져가실 수 있나요?'라고 명시했습니다."
          },
          {
            "id": "rq3",
            "question": "아딜라 씨가 상품에 대해 불만을 느낀 두 가지 이유는 무엇입니까?",
            "options": [
              "색상이 화면보다 어둡고 어깨끈이 너무 짧아서",
              "가방 크기가 너무 크고 지퍼가 고장 나서",
              "가방에서 냄새가 나고 배송 상자가 찢어져서",
              "가죽 재질이 마음에 안 들고 가격이 너무 비싸서"
            ],
            "correct": 0,
            "explanation": "본문에 '화면에서 본 것보다 색깔이 어둡습니다'와 '끈도 너무 짧아서 어깨에 메면 불편합니다'라고 적혀 있습니다."
          }
        ]
      },
      "writing": {
        "title": "쇼핑몰 반품/교환 요청서 작성하기 (Viết thư khiếu nại yêu cầu đổi trả hàng)",
        "topic": "Đóng vai khách hàng viết bài đăng trên bảng tư vấn trực tuyến (1:1 게시판) để yêu cầu đổi hoặc trả lại một món đồ đã mua qua mạng do gặp lỗi hoặc không vừa ý",
        "guide": [
          "Tiêu đề & Lời chào: Nêu rõ mã đơn hàng hoặc tên sản phẩm kèm lời chào lịch sự (안녕하세요? 주문한 상품 교환/반품 문의드립니다).",
          "Lý do: Miêu tả chi tiết tình trạng sản phẩm thực tế khác với hình ảnh trên mạng ra sao (dùng '화면에서 본 것과 달리...', '생각보다...').",
          "Yêu cầu & Điều kiện: Nêu rõ muốn đổi lấy size/màu khác hay hoàn lại tiền, hỏi về chi phí vận chuyển (dùng 'N밖에', 'V-(으)려고 하다').",
          "Kết thư: Lời cảm ơn và mong đợi phản hồi sớm (빠른 확인과 답변 부탁드립니다)."
        ],
        "frame": "[Tiêu đề]:\\n[주문번호: ______] 상품 교환 및 반품 신청합니다.\\n\\n[Lời chào & Thông tin đơn hàng]:\\n안녕하세요? 지난 [ 날짜 ]에 귀사 쇼핑몰에서 [ 상품명 ]을/를 주문하여 오늘 배송받은 고객입니다.\\n\\n[Lý do khiếu nại]:\\n포장을 뜯고 확인해 보니, 웹사이트 상세 페이지에서 본 것과 달리 [ __________________ ]. 사이즈도 너무 [ ______ ]어서 착용하기가 어렵습니다.\\n\\n[Yêu cầu giải quyết]:\\n따라서 동일한 디자인의 [ 다른 색상 / 한 치수 큰 사이즈 ]로 교환하거나 전액 환불받고 싶습니다. 제가 평일에는 직장 근무 때문에 [ ______ ]밖에 시간이 안 되는데 반품 수거가 언제쯤 가능한지요?\\n\\n[Kết bài]:\\n구체적인 반품 절차와 추가 배송비 결제 방법을 안내해 주시기 바랍니다. 빠른 답변 부탁드립니다. 감사합니다.",
        "sample": "[주문번호: 20261129-8472] 신발 사이즈 교환 및 반품 문의드립니다.\\n\\n안녕하세요? 지난 금요일에 귀사 쇼핑몰에서 가을 신상품 스니커즈(240mm)를 주문하여 오늘 배송받은 구매자입니다.\\n\\n배송은 아주 빨라서 감사했습니다만, 막상 상자를 열어 신어 보니 발볼 부분이 생각보다 너무 좁아서 걸을 때 발가락이 몹시 아픕니다. 게다가 신발 옆면의 바느질 마감도 화면에서 보았던 것보다 깔끔하지 않아서 조금 실망스러웠습니다.\\n\\n디자인 자체는 마음에 들기 때문에 가능하다면 한 치수 더 큰 245mm 사이즈로 교환하고 싶습니다. 만약 245mm 재고가 품절이라면 전액 환불을 요청드립니다. 제가 낮에는 회사 근무 때문에 통화가 어렵고 저녁 7시 이후나 주말밖에 연락을 받을 수 없거든요.\\n\\n교환 시 발생하는 왕복 배송비 입금 계좌와 반품 택배 접수 절차를 문자로 자세히 안내해 주시면 감사하겠습니다. 담당자님의 빠른 확인과 답변 부탁드립니다. 감사합니다."
      }
    },
    "4": {
      "id": "4",
      "course": "ilk4",
      "titleKo": "후회 (일찍 출발했어야 했는데 / 아무리 후회해도 소용없어요)",
      "titleVi": "Sự hối tiếc (Đáng lẽ phải xuất phát sớm hơn / Dù hối tiếc cũng vô ích)",
      "topic": "후회와 건강·생활 습관 (Hối tiếc, Sức khỏe & Thói quen sinh hoạt)",
      "summary": "Tổng hợp toàn diện 단원 4 sách I Love Korean 4 (gồm cả 1과 & 2과): Học cách bày tỏ sự tiếc nuối trong quá khứ (-았어야/었어야 했는데), tường thuật gián tiếp lời rủ rê (-자고 하다), nhấn mạnh dù thế nào đi nữa (아무리 -아/어도), và nhắc nhở điều người nghe đã biết (-잖아요).",
      "grammar": [
        {
          "id": "ilk4_g1",
          "title": "V-았어야/었어야 했는데",
          "meaning": "Đáng lẽ (phải) làm gì... (tiếc nuối, hối hận)",
          "explanation": "Diễn tả sự tiếc nuối hoặc hối hận về một việc đáng lẽ nên làm trong quá khứ nhưng thực tế người nói đã không làm. Thường dịch là 'lẽ ra phải...', 'đáng lẽ phải...'.\n\nTrong văn nói thân mật hàng ngày, cấu trúc này có thể dùng dạng tương đương là 'V-았어야/었어야 됐는데' mà không thay đổi ý nghĩa. Dạng phủ định 'đáng lẽ không nên làm gì' là 'V-지 말았어야 했는데' hoặc '안 V-았어야/었어야 했는데'.",
          "conjugation": [
            {
              "type": "Gốc động từ có nguyên âm kết thúc là 'ㅏ, ㅗ'",
              "rule": "+ -았어야 했는데",
              "example": "가다 → 갔어야 했는데, 보다 → 봤어야 했는데, 사다 → 샀어야 했는데"
            },
            {
              "type": "Gốc động từ có nguyên âm kết thúc khác 'ㅏ, ㅗ'",
              "rule": "+ -었어야 했는데",
              "example": "먹다 → 먹었어야 했는데, 읽다 → 읽었어야 했는데, 배우다 → 배웠어야 했는데"
            },
            {
              "type": "Động từ kết thúc bằng '하다'",
              "rule": "+ -했어야 했는데",
              "example": "출발하다 → 출발했어야 했는데, 공부하다 → 공부했어야 했는데, 준비하다 → 준비했어야 했는데"
            },
            {
              "type": "Dạng phủ định (Đáng lẽ không nên làm)",
              "rule": "+ -지 말았어야 했는데",
              "example": "술을 많이 마시다 → 술을 많이 마시지 말았어야 했는데, 사다 → 사지 말았어야 했는데"
            }
          ],
          "notes": "Cấu trúc này có thể đứng ở cuối câu kèm dấu chấm lửng (……) để thể hiện sự bùi ngùi tiếc nuối, hoặc đóng vai trò liên từ kết nối vế câu trước với hệ quả ở vế sau (ví dụ: '일찍 출발했어야 했는데 늦게 출발해서 기차를 놓쳤어요').",
          "examples": [
            {
              "ko": "늦어서 미안해. 좀 더 일찍 출발했어야 했는데 길에서 차가 너무 막혔어.",
              "vi": "Xin lỗi vì đến muộn. Đáng lẽ mình phải xuất phát sớm hơn, nhưng đường tắc xe quá."
            },
            {
              "ko": "시험을 잘 못 봤어요. 방학 때 한국어능력시험 공부를 좀 더 열심히 했어야 했는데…….",
              "vi": "Tôi làm bài thi không tốt. Lẽ ra tôi phải ôn thi TOPIK chăm chỉ hơn vào kỳ nghỉ mới phải……"
            },
            {
              "ko": "오늘 실수 없이 발표를 마치려면 자료를 좀 더 꼼꼼하게 준비했어야 됐는데 아쉬워요.",
              "vi": "Để buổi thuyết trình hôm nay không gặp sai sót thì đáng lẽ mình phải chuẩn bị tài liệu kỹ lưỡng hơn, tiếc thật đấy."
            },
            {
              "ko": "어제 술을 그렇게 많이 마시지 말았어야 했는데 오늘 아침에 머리가 너무 아파요.",
              "vi": "Đáng lẽ hôm qua không nên uống nhiều rượu như thế, sáng nay đầu tôi đau như búa bổ."
            }
          ],
          "quickQuiz": {
            "question": "Chọn cách chia đúng của động từ '일어나다' (thức dậy) khi muốn nói: 'Đáng lẽ sáng nay tôi phải dậy sớm hơn (nhưng thực tế đã ngủ quên)':",
            "options": [
              "일찍 일어났어야 했는데",
              "일찍 일어나자고 했는데",
              "일찍 일어나야 했는데",
              "일찍 일어나지 않았어야 했는데"
            ],
            "correct": 0,
            "explanation": "Động từ 일어나다 (nguyên âm cuối ㅏ) chia thành 일어났어야 했는데 diễn tả sự tiếc nuối vì đã không dậy sớm trong quá khứ."
          }
        },
        {
          "id": "ilk4_g2",
          "title": "V-자고 하다",
          "meaning": "(Ai đó) rủ / đề nghị cùng làm gì... (Gián tiếp câu rủ rê)",
          "explanation": "Dùng để truyền đạt lại lời đề nghị, rủ rê (청유문) mà người nói hoặc người khác đã đưa ra trước đó cho đối phương hoặc bên thứ ba. Tương đương nghĩa tiếng Việt: '...rủ cùng làm gì', '...bảo cùng làm gì'.\n\nDạng phủ định (rủ đừng làm gì) dùng cấu trúc: 'V-지 말자고 하다'. Khi người rủ là bậc bề trên hoặc cần tôn kính, có thể dùng 'V-자고 하시다'.",
          "conjugation": [
            {
              "type": "Động từ có hay không có phụ âm cuối (patchim)",
              "rule": "+ -자고 하다",
              "example": "가다 → 가자고 하다, 먹다 → 먹자고 하다, 타다 → 타자고 하다"
            },
            {
              "type": "Động từ kết thúc bằng '하다'",
              "rule": "+ -자고 하다",
              "example": "운동하다 → 운동하자고 하다, 공부하다 → 공부하자고 하다, 산책하다 → 산책하자고 하다"
            },
            {
              "type": "Dạng phủ định (Rủ cùng ĐỪNG làm gì)",
              "rule": "+ -지 말자고 하다",
              "example": "가지 말자고 하다, 포기하지 말자고 하다, 밖에서 이야기하지 말자고 하다"
            }
          ],
          "notes": "Khác với '-라고 하다' (tường thuật câu mệnh lệnh: bảo ai làm gì), '-자고 하다' luôn hàm ý hành động đó được thực hiện CÙNG NHAU (người đề nghị và người nghe cùng tham gia).",
          "examples": [
            {
              "ko": "친구가 방학 때 인턴 프로그램에 참가하자고 해서 함께 지원했어요.",
              "vi": "Bạn tôi rủ cùng tham gia chương trình thực tập vào kỳ nghỉ nên chúng tôi đã cùng nộp đơn."
            },
            {
              "ko": "미아 씨가 부산 갈 때 KTX를 타자고 했어요.",
              "vi": "Mia đã rủ cùng đi tàu KTX khi đi Busan."
            },
            {
              "ko": "친구가 수업 시간에 영어로 이야기하지 말자고 했어요.",
              "vi": "Bạn tôi bảo trong giờ học chúng mình đừng nói chuyện bằng tiếng Anh nữa."
            },
            {
              "ko": "날씨가 너무 추우니까 유카 씨가 오늘은 밖에 나가지 말자고 했어요.",
              "vi": "Vì thời tiết quá lạnh nên Yuka rủ hôm nay đừng ra ngoài nữa."
            }
          ],
          "quickQuiz": {
            "question": "Chuyển câu trực tiếp sau sang câu gián tiếp: 친구가 '주말에 같이 등산 가자!'라고 했어요.",
            "options": [
              "친구가 주말에 같이 등산 가자고 했어요.",
              "친구가 주말에 같이 등산 가라고 했어요.",
              "친구가 주말에 같이 등산 간다고 했어요.",
              "친구가 주말에 같이 등산 갔어야 했다고 했어요."
            ],
            "correct": 0,
            "explanation": "Câu rủ rê dạng trực tiếp '가자' khi chuyển sang gián tiếp trở thành '가자고 하다'."
          }
        },
        {
          "id": "ilk4_g3",
          "title": "아무리 A/V-아도/어도",
          "meaning": "Dù có... đến đâu / đến mấy đi nữa thì...",
          "explanation": "Phó từ '아무리' kết hợp với ngữ pháp giả định nhượng bộ '-아도/어도' nhằm nhấn mạnh mức độ cực đoan hoặc nỗ lực cao độ của hành động/trạng thái ở vế trước, nhưng vế sau vẫn diễn ra độc lập hoặc không thay đổi kết quả như mong muốn.\n\nThường đi kèm với các biểu hiện phủ định hoặc vô hiệu hóa ở vế sau như: 소용없다 (vô ích), 안 되다 (không được), 어렵다 (khó khăn), 불가능하다 (bất khả thi). Khi kết hợp với Danh từ, cấu trúc có dạng '아무리 N(이)라도'.",
          "conjugation": [
            {
              "type": "Tính từ/Động từ có nguyên âm cuối là 'ㅏ, ㅗ'",
              "rule": "아무리 + -아도",
              "example": "좋다 → 아무리 좋아도, 가다 → 아무리 가도, 바쁘다 → 아무리 바빠도"
            },
            {
              "type": "Tính từ/Động từ có nguyên âm cuối khác 'ㅏ, ㅗ'",
              "rule": "아무리 + -어도",
              "example": "먹다 → 아무리 먹어도, 피곤하다 → 아무리 피곤해도, 어렵다 → 아무리 어려워도"
            },
            {
              "type": "Bất quy tắc ㅂ",
              "rule": "ㅂ → 우 + -어도",
              "example": "맵다 → 아무리 매워도, 춥다 → 아무리 추워도"
            },
            {
              "type": "Đi với Danh từ (N)",
              "rule": "아무리 + N(이)라도",
              "example": "부자 → 아무리 부자라도, 전문가 → 아무리 전문가라도"
            }
          ],
          "notes": "Cấu trúc này mang tính nhấn mạnh mạnh mẽ hơn so với liên từ '-아도/어도' thông thường. '아무리' tạo ra sắc thái: dù có thử mọi cách hay đẩy cường độ lên mức cao nhất thì sự thật/hậu quả vẫn không suy chuyển.",
          "examples": [
            {
              "ko": "건강을 잃고 나면 아무리 후회해도 소용없어요.",
              "vi": "Một khi đã mất đi sức khỏe thì dù có hối hận đến mấy cũng vô ích."
            },
            {
              "ko": "아무리 일이 많아도 건강을 위해서 가끔은 쉬어야 돼요.",
              "vi": "Dù công việc có nhiều đến đâu đi nữa thì vì sức khỏe thỉnh thoảng bạn cũng phải nghỉ ngơi."
            },
            {
              "ko": "동생한테 여러 번 말했는데 아무리 말해도 제 말을 안 들어요.",
              "vi": "Tôi đã nói với em tôi nhiều lần rồi nhưng dù có nói đến thế nào nó cũng chẳng thèm nghe."
            },
            {
              "ko": "이 코트는 아무리 비싸도 디자인이 너무 마음에 들어서 꼭 사고 싶어요.",
              "vi": "Chiếc áo khoác này dù có đắt đến mấy tôi cũng nhất định muốn mua vì quá thích kiểu dáng."
            }
          ],
          "quickQuiz": {
            "question": "Điền vào chỗ trống: '기억을 되살리려고 했지만 [ ________ ] 생각이 안 나요.' (Tôi đã cố nhớ lại nhưng dù có nghĩ thế nào cũng không nhớ ra).",
            "options": [
              "아무리 생각해도",
              "생각했어야 했는데",
              "생각하자고 해도",
              "생각하잖아요"
            ],
            "correct": 0,
            "explanation": "Cấu trúc '아무리 생각해도' (dù có suy nghĩ thế nào chăng nữa) kết hợp tự nhiên với vế sau '생각이 안 나요' (cũng không nhớ ra)."
          }
        },
        {
          "id": "ilk4_g4",
          "title": "A/V-잖아요",
          "meaning": "Chẳng phải là... sao / mà (nhắc nhở điều đã biết)",
          "explanation": "Dùng khi người nói muốn nhắc nhở, nhấn mạnh hoặc xác nhận lại một sự việc, lý do mà người nói tin rằng người nghe cũng đã biết, hoặc đó là một thực tế hiển nhiên.\n\nHay dùng trong khẩu ngữ hàng ngày để giải thích lý do, an ủi, hoặc phản hồi nhẹ nhàng thắc mắc của đối phương. Tương đương tiếng Việt: '...mà', 'chẳng phải... sao'.",
          "conjugation": [
            {
              "type": "Động từ / Tính từ (Hiện tại)",
              "rule": "+ -잖아요",
              "example": "가다 → 가잖아요, 많다 → 많잖아요, 알다 → 알잖아요, 피곤하다 → 피곤하잖아요"
            },
            {
              "type": "Thì Quá khứ",
              "rule": "+ -았/었잖아요",
              "example": "갔다 → 갔잖아요, 먹었다 → 먹었잖아요, 아까 말하다 → 아까 말했잖아요"
            },
            {
              "type": "Danh từ (Hiện tại)",
              "rule": "+ -잖아요 / -이잖아요",
              "example": "친구 → 친구잖아요, 학생 → 학생이잖아요, 주말 → 주말이잖아요"
            },
            {
              "type": "Danh từ (Quá khứ)",
              "rule": "+ -였잖아요 / -이었잖아요",
              "example": "의사 → 의사였잖아요, 학생 → 학생이었잖아요"
            }
          ],
          "notes": "Cần chú ý ngữ điệu khi nói. Nếu dùng với giọng gắt gỏng, '-잖아요' có thể mang sắc thái trách móc ('Tôi đã bảo rồi mà không chịu nghe!'). Vì vậy khi giao tiếp với người lớn tuổi hoặc bối cảnh trang trọng nên dùng các đuôi câu kính ngữ khác như '-지 않습니까?', '-지요?'.",
          "examples": [
            {
              "ko": "시험공부를 못 했어요. 어떡하죠? — 아직 시험까지 며칠 시간이 있잖아요. 너무 걱정하지 마세요.",
              "vi": "Tôi chưa ôn thi được chữ nào. Làm sao bây giờ? — Vẫn còn vài ngày nữa mới thi mà. Đừng quá lo lắng!"
            },
            {
              "ko": "이제 괜찮아? 아까 머리 아프다고 했잖아.",
              "vi": "Bây giờ cậu đã đỡ hơn chưa? Lúc nãy cậu bảo đau đầu mà."
            },
            {
              "ko": "다쿠야 씨, 부산 갈 때 KTX를 타는 게 어때요? 값은 좀 비싸지만 시간을 아낄 수 있잖아요.",
              "vi": "Anh Takuya, khi đi Busan sao không đi tàu KTX? Giá hơi đắt một chút nhưng chẳng phải là tiết kiệm được thời gian sao."
            },
            {
              "ko": "저 두 사람은 정말 친한 것 같아요. — 두 사람이 어렸을 때부터 한동네 친구였잖아요.",
              "vi": "Hai người kia thân nhau thật đấy. — Chẳng phải họ là bạn bè cùng xóm từ thuở bé sao."
            }
          ],
          "quickQuiz": {
            "question": "A: '오늘 왜 이렇게 두꺼운 패딩을 입었어요?' — B: '오늘 기온이 영하 10도까지 [ ________ ].'",
            "options": [
              "내려갔잖아요",
              "내려갔어야 했는데",
              "내려가자고 했어요",
              "아무리 내려가도"
            ],
            "correct": 0,
            "explanation": "B dùng '-잖아요' (cụ thể là thì quá khứ 내려갔잖아요) để giải thích lý do hiển nhiên cho A: 'Chẳng phải hôm nay nhiệt độ đã hạ xuống âm 10 độ rồi sao mà'."
          }
        }
      ],
      "vocabulary": [
        {
          "category": "기회와 아쉬움 (Cơ hội, sự do dự & tiếc nuối)",
          "words": [
            {
              "ko": "망설이다",
              "hanja": "Không có",
              "en": "",
              "vi": "do dự, chần chừ, lưỡng lự",
              "examples": [
                {
                  "ko": "좋은 기회가 왔을 때 망설이지 말고 도전해야 합니다.",
                  "vi": "Khi cơ hội tốt đến, đừng do dự mà hãy dũng cảm thử sức."
                }
              ],
              "syn": "주저하다, 결정을 못 내리다",
              "ant": "결단하다, 밀어붙이다"
            },
            {
              "ko": "기회를 놓치다",
              "hanja": "機會 (Kơ Hội)",
              "en": "",
              "vi": "bỏ lỡ cơ hội, để tuột mất cơ hội",
              "examples": [
                {
                  "ko": "준비가 안 되어 있으면 눈앞에 온 좋은 기회를 놓치기 쉽습니다.",
                  "vi": "Nếu không chuẩn bị kỹ lưỡng thì rất dễ bỏ lỡ cơ hội tốt ngay trước mắt."
                }
              ],
              "syn": "때를 놓치다",
              "ant": "기회를 잡다, 기회를 얻다"
            },
            {
              "ko": "포기하다",
              "hanja": "抛棄 (Phao Khí)",
              "en": "",
              "vi": "từ bỏ, bỏ cuộc",
              "examples": [
                {
                  "ko": "저는 어렸을 때 물이 무서워서 수영 배우는 것을 포기했어요.",
                  "vi": "Hồi nhỏ vì sợ nước nên tôi đã từ bỏ việc học bơi."
                }
              ],
              "syn": "그만두다, 손을 떼다",
              "ant": "끝까지 해내다, 지속하다"
            },
            {
              "ko": "후회하다",
              "hanja": "後悔 (Hậu Hối)",
              "en": "",
              "vi": "hối hận, ăn năn, tiếc nuối",
              "examples": [
                {
                  "ko": "그때 친구들과 더 많은 추억을 쌓지 못한 것을 깊이 후회하고 있어요.",
                  "vi": "Tôi đang vô cùng hối hận vì lúc đó đã không cùng bạn bè tạo nên nhiều kỷ niệm hơn."
                }
              ],
              "syn": "가슴을 치다, 뉘우치다",
              "ant": "만족하다, 보람을 느끼다"
            },
            {
              "ko": "아쉽다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "tiếc nuối, chưa thỏa lòng, không nỡ",
              "examples": [
                {
                  "ko": "한국을 떠날 날이 다가오니까 해보지 못한 일들이 너무 아쉬워요.",
                  "vi": "Ngày phải rời Hàn Quốc đang đến gần khiến tôi cảm thấy vô cùng tiếc nuối những việc mình chưa kịp làm."
                }
              ],
              "syn": "서운하다, 섭섭하다",
              "ant": "홀가분하다, 후련하다"
            },
            {
              "ko": "깜박",
              "hanja": "Từ tượng hình",
              "en": "",
              "vi": "chốc lát, thoáng chốc (quên bẵng)",
              "examples": [
                {
                  "ko": "오늘 동생 생일이었는데 축하 전화를 깜박 잊어버렸어요.",
                  "vi": "Hôm nay là sinh nhật em tôi mà tôi lại quên bẵng mất việc gọi điện chúc mừng."
                }
              ],
              "syn": "깜빡, 깜빡깜빡",
              "ant": "또렷하게, 분명하게"
            },
            {
              "ko": "새벽",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "sáng sớm tinh mơ, rạng đông",
              "examples": [
                {
                  "ko": "새벽에 일찍 일어나서 운동을 꾸준히 하는 사람이 많습니다.",
                  "vi": "Có rất nhiều người kiên trì dậy từ sáng sớm tinh mơ để tập thể dục."
                }
              ],
              "syn": "이른 아침, 동틀 녘",
              "ant": "심야, 늦은 밤"
            },
            {
              "ko": "키우다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "nuôi dưỡng, phát triển (thú cưng/khả năng)",
              "examples": [
                {
                  "ko": "외로울 때 반려동물을 키우면 큰 위로가 되기도 합니다.",
                  "vi": "Những lúc cô đơn, việc nuôi thú cưng đôi khi mang lại sự an ủi rất lớn."
                }
              ],
              "syn": "기르다, 양육하다",
              "ant": ""
            },
            {
              "ko": "인턴",
              "hanja": "Gốc tiếng Anh (Intern)",
              "en": "",
              "vi": "thực tập sinh, chương trình thực tập",
              "examples": [
                {
                  "ko": "방학 동안 글로벌 IT 기업에서 인턴으로 일하면서 실무를 배웠어요.",
                  "vi": "Trong kỳ nghỉ hè, tôi đã làm thực tập sinh tại một tập đoàn IT toàn cầu và học được nhiều nghiệp vụ thực tế."
                }
              ],
              "syn": "수습사원",
              "ant": "정규직, 베테랑"
            },
            {
              "ko": "성적",
              "hanja": "成績 (Thành Tích)",
              "en": "",
              "vi": "thành tích, điểm số",
              "examples": [
                {
                  "ko": "한국어능력시험(TOPIK) 성적이 있어야 취업 비자를 신청할 수 있습니다.",
                  "vi": "Phải có bảng điểm kỳ thi Năng lực tiếng Hàn (TOPIK) mới có thể nộp đơn xin visa làm việc."
                }
              ],
              "syn": "점수, 학점, 성과",
              "ant": ""
            },
            {
              "ko": "어쩔 수 없다",
              "hanja": "Quán dụng ngữ",
              "en": "",
              "vi": "không còn cách nào khác, đành chịu",
              "examples": [
                {
                  "ko": "이미 지난 일이니 아쉽지만 어쩔 수 없지요. 앞으로 잘하면 돼요.",
                  "vi": "Chuyện cũng đã qua rồi nên dù tiếc nuối nhưng cũng đành chịu thôi. Từ nay làm tốt là được."
                }
              ],
              "syn": "도리가 없다, 불가피하다",
              "ant": "방법이 있다"
            },
            {
              "ko": "취업 비자",
              "hanja": "就業 (Tựu Nghiệp) + Visa",
              "en": "",
              "vi": "thị thực làm việc, visa lao động",
              "examples": [
                {
                  "ko": "졸업 후에 한국 회사에 취직해서 정식으로 취업 비자를 발급받았습니다.",
                  "vi": "Sau khi tốt nghiệp, tôi xin được việc ở công ty Hàn Quốc và đã được cấp visa lao động chính thức."
                }
              ],
              "syn": "노동 비자",
              "ant": "유학 비자, 관광 비자"
            },
            {
              "ko": "분실물 센터",
              "hanja": "紛失物 (Phân Thất Vật) + Center",
              "en": "",
              "vi": "trung tâm tiếp nhận đồ thất lạc",
              "examples": [
                {
                  "ko": "지하철에 가방을 두고 내렸다면 역무실이나 분실물 센터에 문의해 보세요.",
                  "vi": "Nếu để quên túi xách trên tàu điện ngầm thì hãy thử liên hệ với phòng quản lý ga hoặc trung tâm đồ thất lạc."
                }
              ],
              "syn": "유실물 센터",
              "ant": ""
            },
            {
              "ko": "종점",
              "hanja": "終點 (Chung Điểm)",
              "en": "",
              "vi": "trạm cuối, bến cuối cùng",
              "examples": [
                {
                  "ko": "이 버스의 종점에 가면 분실물을 보관하는 사무실이 있습니다.",
                  "vi": "Nếu đi đến trạm cuối của tuyến xe buýt này sẽ có văn phòng lưu trữ đồ thất lạc."
                }
              ],
              "syn": "종착역, 종착지",
              "ant": "기점 (Điểm xuất phát)"
            },
            {
              "ko": "무음",
              "hanja": "無音 (Vô Âm)",
              "en": "",
              "vi": "chế độ im lặng, không có tiếng",
              "examples": [
                {
                  "ko": "도서관이나 극장 안에서는 휴대폰을 무음으로 설정해 두어야 합니다.",
                  "vi": "Trong thư viện hoặc rạp chiếu phim, bắt buộc phải cài đặt điện thoại ở chế độ im lặng."
                }
              ],
              "syn": "진동 (rung), 묵음",
              "ant": "벨소리 (chuông reo)"
            }
          ]
        },
        {
          "category": "건강, 생활 습관 & 후회 (Sức khỏe, thói quen sinh hoạt & sự hối tiếc)",
          "words": [
            {
              "ko": "과식하다",
              "hanja": "過食 (Quá Thực)",
              "en": "",
              "vi": "ăn quá no, ăn quá mức (bội thực)",
              "examples": [
                {
                  "ko": "스트레스를 받을 때마다 과식하는 습관은 위 건강에 매우 해롭습니다.",
                  "vi": "Thói quen cứ mỗi khi bị căng thẳng lại ăn uống quá độ rất có hại cho dạ dày."
                }
              ],
              "syn": "폭식하다",
              "ant": "소식하다 (ăn ít thanh đạm), 절식하다"
            },
            {
              "ko": "과음하다",
              "hanja": "過飮 (Quá Ẩm)",
              "en": "",
              "vi": "uống rượu quá chén, uống quá chén",
              "examples": [
                {
                  "ko": "어제 회식 자리에서 과음하는 바람에 오늘 하루 종일 속이 안 좋아요.",
                  "vi": "Vì uống quá chén trong buổi liên hoan công ty hôm qua nên cả ngày hôm nay bụng tôi cồn cào khó chịu."
                }
              ],
              "syn": "폭음하다",
              "ant": "절주하다 (uống có chừng mực), 금주하다 (kiêng rượu)"
            },
            {
              "ko": "과로하다",
              "hanja": "過勞 (Quá Lao)",
              "en": "",
              "vi": "làm việc quá sức, lao lực",
              "examples": [
                {
                  "ko": "프로젝트 마감 때문에 며칠 밤을 새우며 과로했더니 결국 몸살이 났어요.",
                  "vi": "Vì hạn chót dự án mà tôi thức trắng mấy đêm làm việc quá sức, rốt cuộc đã bị ốm nằm liệt giường."
                }
              ],
              "syn": "무리하다, 혹사하다",
              "ant": "휴식을 취하다, 안정을 취하다"
            },
            {
              "ko": "챙기다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "mang theo, thu xếp, chuẩn bị chu đáo, chăm lo",
              "examples": [
                {
                  "ko": "외출할 때는 우산과 지갑을 반드시 챙겼는지 확인하는 것이 좋아요.",
                  "vi": "Khi ra ngoài, bạn nên kiểm tra xem mình đã mang theo ô và ví tiền chưa."
                }
              ],
              "syn": "거두다, 마련하다, 준비하다",
              "ant": "빠뜨리다, 빼놓다"
            },
            {
              "ko": "분실하다",
              "hanja": "紛失 (Phân Thất)",
              "en": "",
              "vi": "đánh mất, làm thất lạc",
              "examples": [
                {
                  "ko": "외국 여행 중에 여권이나 신용카드를 분실하지 않도록 각별히 조심하세요.",
                  "vi": "Trong chuyến du lịch nước ngoài, hãy đặc biệt cẩn thận để không làm thất lạc hộ chiếu hay thẻ tín dụng."
                }
              ],
              "syn": "잃어버리다, 빼앗기다",
              "ant": "습득하다 (nhặt được), 찾다"
            },
            {
              "ko": "소용없다",
              "hanja": "所用 (Sở Dụng) + 없다",
              "en": "",
              "vi": "vô ích, chẳng được tích sự gì, không có tác dụng",
              "examples": [
                {
                  "ko": "이미 버스가 떠나 버렸으니 아무리 발을 동동 굴러도 소용없습니다.",
                  "vi": "Xe buýt đã chạy mất rồi nên dù bạn có sốt ruột dậm chân thế nào cũng vô ích thôi."
                }
              ],
              "syn": "소용이 없다, 쓸데없다, 헛수고이다",
              "ant": "유용하다, 쓸모 있다, 효과가 있다"
            },
            {
              "ko": "헤어지다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "chia tay, tan họp, ly tán",
              "examples": [
                {
                  "ko": "아무리 화가 나도 홧김에 연인에게 헤어지자고 말하면 후회하게 됩니다.",
                  "vi": "Dù có giận đến mấy, nếu lỡ nói lời chia tay với người yêu trong lúc nóng giận thì bạn sẽ phải hối hận."
                }
              ],
              "syn": "이별하다, 갈라서다",
              "ant": "만나다, 결합하다"
            },
            {
              "ko": "감기 기운",
              "hanja": "感氣 (Cảm Khí) + 氣運",
              "en": "",
              "vi": "triệu chứng chớm cảm, gai người",
              "examples": [
                {
                  "ko": "목이 간질간질하고 감기 기운이 있어서 오늘은 일찍 자려고 해요.",
                  "vi": "Cổ họng tôi ngứa rát và có dấu hiệu chớm cảm nên hôm nay tôi định đi ngủ sớm."
                }
              ],
              "syn": "초기 감기 증상",
              "ant": ""
            },
            {
              "ko": "신경을 쓰다",
              "hanja": "神經 (Thần Kinh) + 쓰다",
              "en": "",
              "vi": "để tâm, bận tâm, chú ý chăm chút",
              "examples": [
                {
                  "ko": "학교 성적에만 신경을 쓰느라 건강과 대인 관계를 소홀히 해서는 안 됩니다.",
                  "vi": "Không nên chỉ bận tâm đến điểm số ở trường mà lơ là sức khỏe và các mối quan hệ xã hội."
                }
              ],
              "syn": "마음을 쓰다, 관심을 기울이다",
              "ant": "무신경하다, 방관하다"
            }
          ]
        },
        {
          "category": "Đọc hiểu & Biểu hiện TOPIK II (읽고 쓰기 & 고급 확장)",
          "words": [
            {
              "ko": "어울리다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "hòa nhập, chơi chung, kết thân; phù hợp (trang phục)",
              "examples": [
                {
                  "ko": "유학 초기에는 낯선 환경 탓에 현지 친구들과 자주 어울리지 못했어요.",
                  "vi": "Giai đoạn đầu mới sang du học, do môi trường xa lạ nên tôi chưa thể hòa nhập và chơi chung thường xuyên với các bạn bản xứ."
                }
              ],
              "syn": "사귀다, 교제하다, 조화되다",
              "ant": "겉돌다 (lạc lõng), 고립되다"
            },
            {
              "ko": "귀찮다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "phiền toái, lười biếng, ngán ngẩm",
              "examples": [
                {
                  "ko": "주말에 외출하는 것이 귀찮아서 하루 종일 방에만 있었더니 몸이 더 찌뿌둥해요.",
                  "vi": "Vì lười ra ngoài vào cuối tuần nên tôi ở lì trong phòng cả ngày, khiến người ngợm càng thêm uể oải."
                }
              ],
              "syn": "성가시다, 번거롭다",
              "ant": "즐겁다, 홀가분하다"
            },
            {
              "ko": "도전하다",
              "hanja": "挑戰 (Khiêu Chiến)",
              "en": "",
              "vi": "thử thách bản thân, dấn thân, chinh phục",
              "examples": [
                {
                  "ko": "실패를 두려워하지 않고 새로운 분야에 적극적으로 도전하는 자세가 필요합니다.",
                  "vi": "Chúng ta cần có thái độ tích cực dấn thân vào những lĩnh vực mới mà không sợ hãi thất bại."
                }
              ],
              "syn": "시도하다, 부딪치다",
              "ant": "안주하다 (an phận), 포기하다"
            },
            {
              "ko": "뼈저리게 느끼다",
              "hanja": "Quán dụng ngữ (TOPIK Trung-Cao cấp)",
              "en": "",
              "vi": "thấm thía sâu sắc, cảm nhận đến tận xương tủy",
              "examples": [
                {
                  "ko": "큰 병을 앓고 나서야 평소 건강 관리의 소중함을 뼈저리게 느꼈습니다.",
                  "vi": "Sau khi trải qua một trận ốm thập tử nhất sinh, tôi mới thấm thía sâu sắc sự quý giá của việc chăm sóc sức khỏe thường ngày."
                }
              ],
              "syn": "절실히 깨닫다, 뼛속 깊이 새기다",
              "ant": ""
            },
            {
              "ko": "되돌릴 수 없다",
              "hanja": "Quán dụng ngữ",
              "en": "",
              "vi": "không thể quay ngược thời gian, không thể cứu vãn",
              "examples": [
                {
                  "ko": "한 번 흘러간 시간과 내뱉은 말은 다시는 되돌릴 수 없습니다.",
                  "vi": "Thời gian một khi đã trôi qua và lời nói một khi đã thốt ra thì không bao giờ có thể quay ngược lại được nữa."
                }
              ],
              "syn": "돌이킬 수 없다, 만회할 수 없다",
              "ant": "회복하다"
            },
            {
              "ko": "소 잃고 외양간 고친다",
              "hanja": "Tục ngữ tiếng Hàn (속담)",
              "en": "",
              "vi": "Mất bò mới lo làm chuồng (thành ngữ)",
              "examples": [
                {
                  "ko": "사고가 난 뒤에야 안전 점검을 하는 것은 '소 잃고 외양간 고치는' 격입니다.",
                  "vi": "Chờ đến khi xảy ra tai nạn rồi mới đi kiểm tra an toàn thì đúng là cảnh 'mất bò mới lo làm chuồng'."
                }
              ],
              "syn": "사후약방문 (死後藥方文)",
              "ant": "유비무환 (有備無患 - cẩn tắc vô ưu)"
            },
            {
              "ko": "엎질러진 물",
              "hanja": "Quán dụng ngữ (TOPIK)",
              "en": "",
              "vi": "nước đã đổ khó vớt (chuyện đã rồi, không thể cứu vãn)",
              "examples": [
                {
                  "ko": "이미 엎질러진 물이니 지나간 일에 매달려 자책하기보다는 앞으로의 대책을 세워야 해요.",
                  "vi": "Mọi sự cũng là nước đã đổ khó vớt, thay vì cứ mãi dằn vặt vào chuyện đã qua thì hãy lập kế hoạch đối phó cho tương lai."
                }
              ],
              "syn": "돌이킬 수 없는 일",
              "ant": ""
            },
            {
              "ko": "발등에 불이 떨어지다",
              "hanja": "Quán dụng ngữ (TOPIK)",
              "en": "",
              "vi": "nước đến chân mới nhảy, việc gấp sực tới chân",
              "examples": [
                {
                  "ko": "평소에 미리미리 공부하지 않고 시험 전날 발등에 불이 떨어져서야 벼락치기를 했어요.",
                  "vi": "Bình thường không chịu học bài từ sớm, đợi đến sát ngày thi nước đến chân mới nhảy rồi thức đêm học vẹt."
                }
              ],
              "syn": "일이 다급해지다",
              "ant": "여유가 있다"
            },
            {
              "ko": "건강을 해치다",
              "hanja": "健康 (Kiện Khang) + 해치다",
              "en": "",
              "vi": "làm tổn hại sức khỏe, hủy hoại sức khỏe",
              "examples": [
                {
                  "ko": "무리한 다이어트와 불규칙한 식사는 젊은 층의 건강을 크게 해치는 주원인입니다.",
                  "vi": "Ăn kiêng quá mức và ăn uống thất thường là nguyên nhân chính hủy hoại nghiêm trọng sức khỏe của giới trẻ."
                }
              ],
              "syn": "몸을 망치다",
              "ant": "건강을 돌보다, 건강을 유지하다"
            }
          ]
        }
      ],
      "dialogues": [
        {
          "id": "d1",
          "title": "Đoạn thoại 1: Trượt kỳ thực tập vì thiếu chứng chỉ TOPIK (1과 말하기)",
          "situation": "Thuy thấy Mia vẻ mặt buồn bã trong phòng học nên hỏi thăm lý do. Mia chia sẻ về việc trượt đợt tuyển thực tập hè và hối hận vì trước đây không chịu thi TOPIK cùng bạn bè.",
          "turns": [
            {
              "speaker": "투이",
              "ko": "미아 씨, 무슨 일 있어요? 기분이 안 좋은 것 같아요.",
              "vi": "Mia, có chuyện gì thế? Trông bạn có vẻ không được vui."
            },
            {
              "speaker": "미아",
              "ko": "친구가 방학에 인턴 프로그램에 참가하자고 해서 함께 지원했는데 저만 떨어졌어요.",
              "vi": "Bạn mình rủ cùng tham gia chương trình thực tập vào kỳ nghỉ nên hai đứa cùng nộp hồ sơ, thế nhưng chỉ có mỗi mình bị trượt thôi."
            },
            {
              "speaker": "투이",
              "ko": "왜요? 스펙이나 자격증 때문이에요?",
              "vi": "Sao thế bạn? Do hồ sơ năng lực hay vì chứng chỉ gì à?"
            },
            {
              "speaker": "미아",
              "ko": "아마 한국어능력시험 성적이 없어서 그런 것 같아요. 친구가 전에 함께 한국어능력시험을 보자고 했을 때 봤어야 했는데…….",
              "vi": "Có lẽ là do mình không có điểm thi năng lực tiếng Hàn (TOPIK). Trước đây lúc bạn ấy rủ cùng đi thi TOPIK đáng lẽ mình phải thi cùng mới phải……"
            },
            {
              "speaker": "투이",
              "ko": "좋은 기회를 놓쳐서 아쉽겠어요.",
              "vi": "Bỏ lỡ cơ hội tốt như vậy chắc bạn tiếc lắm."
            },
            {
              "speaker": "미아",
              "ko": "네, 아쉽지만 어쩔 수 없지요. 다음 학기에는 꼭 미리 시험을 준비해서 도전할 거예요.",
              "vi": "Ừ, tiếc thật nhưng biết làm sao được. Học kỳ tới mình nhất định sẽ chuẩn bị thi từ sớm để thử sức lại."
            }
          ],
          "notes": "Cụm từ '어쩔 수 없지요' rất hay dùng khi chấp nhận một sự việc ngoài ý muốn đã xảy ra trong quá khứ mà bản thân không thể thay đổi được.",
          "comprehensionQuiz": [
            {
              "question": "미아 씨가 인턴 프로그램에 떨어진 주된 이유는 무엇이라고 생각합니까?",
              "options": [
                "한국어능력시험 성적이 없어서",
                "지원 마감 날짜를 깜박 잊어버려서",
                "친구가 같이 지원하지 말자고 해서",
                "인턴 근무 시간이 너무 길어서"
              ],
              "correct": 0,
              "explanation": "미아 씨는 '아마 한국어능력시험 성적이 없어서 그런 것 같아요'라고 말했습니다."
            },
            {
              "question": "대화 내용과 일치하지 않는 것은 무엇입니까?",
              "options": [
                "미아 씨의 친구는 인턴 프로그램에 합격했다.",
                "미아 씨는 예전에 친구와 함께 한국어능력시험을 보았다.",
                "미아 씨는 좋은 기회를 놓쳐서 아쉬워하고 있다.",
                "미아 씨는 다음 학기에 시험을 준비할 생각이다."
              ],
              "correct": 1,
              "explanation": "미아 씨는 예전에 친구가 같이 보자고 했을 때 보지 않았기 때문에 '봤어야 했는데'라며 후회하고 있습니다."
            }
          ]
        },
        {
          "id": "d2",
          "title": "Đoạn thoại 2: Quá tải làm việc & Vô ích khi sức khỏe mất đi (2과 말하기)",
          "situation": "Jiwoo và Lauren cùng ngồi nghỉ trên ghế đá công viên vào một ngày đẹp trời. Lauren nhắc nhở Jiwoo về tầm quan trọng của việc nghỉ ngơi và không nên để mất sức khỏe.",
          "turns": [
            {
              "speaker": "지우",
              "ko": "오랜만에 공원에 오니까 좋다!",
              "vi": "Lâu lắm rồi mới ra công viên, thích thật đấy!"
            },
            {
              "speaker": "로렌",
              "ko": "이제 괜찮아? 아까 머리 아프다고 했잖아.",
              "vi": "Bây giờ cậu đã đỡ hơn chưa? Lúc nãy cậu bảo đau đầu mà."
            },
            {
              "speaker": "지우",
              "ko": "응. 몸이 좀 안 좋았는데 맑은 공기 마시며 쉬니까 괜찮은 것 같아.",
              "vi": "Ừ. Người mình hơi mệt một chút nhưng hít thở không khí trong lành rồi nghỉ ngơi nên thấy đỡ hơn rồi."
            },
            {
              "speaker": "로렌",
              "ko": "아무리 일이 많아도 가끔은 쉬어야 돼. 그동안 회사 일 때문에 계속 과로했잖아.",
              "vi": "Dù công việc có nhiều đến đâu thì thi thoảng cũng phải nghỉ ngơi chứ. Suốt thời gian qua cậu liên tục làm việc quá sức rồi mà."
            },
            {
              "speaker": "지우",
              "ko": "맞아. 건강을 잃고 나서 아무리 후회해도 소용없지.",
              "vi": "Đúng thế thật. Một khi đã mất đi sức khỏe thì dù có hối hận đến mấy cũng vô ích."
            },
            {
              "speaker": "로렌",
              "ko": "우리 시원한 음료수 좀 마실까?",
              "vi": "Chúng mình đi uống chút nước giải khát nhé?"
            },
            {
              "speaker": "지우",
              "ko": "좋아. 그런데 서둘러 나올 때 지갑을 안 챙겼어.",
              "vi": "Được đấy. Cơ mà lúc vội đi ra mình quên không mang theo ví tiền rồi."
            },
            {
              "speaker": "로렌",
              "ko": "괜찮아. 오늘은 내가 살게!",
              "vi": "Không sao đâu. Hôm nay để mình đãi!"
            }
          ],
          "notes": "Cụm '건강을 잃고 나서 아무리 후회해도 소용없다' là một câu khuyên răn kinh điển trong văn hóa Hàn Quốc nhằm đề cao việc gìn giữ sức khỏe (건강 관리).",
          "comprehensionQuiz": [
            {
              "question": "로렌이 지우에게 충고한 핵심 내용은 무엇입니까?",
              "options": [
                "아무리 일이 많아도 건강을 위해 가끔은 쉬어야 한다.",
                "외출할 때는 항상 지갑을 잘 챙겨야 한다.",
                "머리가 아플 때는 바로 약국에 가야 한다.",
                "공원보다는 집에서 푹 쉬는 것이 낫다."
              ],
              "correct": 0,
              "explanation": "로렌은 '아무리 일이 많아도 가끔은 쉬어야 돼. 그동안 계속 과로했잖아'라고 조언했습니다."
            },
            {
              "question": "두 사람이 음료수를 마실 때 지우가 겪은 문제는 무엇입니까?",
              "options": [
                "지갑을 챙겨 오지 않았다.",
                "근처에 편의점이 없다.",
                "로렌이 돈이 전혀 없다.",
                "음료수가 다 팔렸다."
              ],
              "correct": 0,
              "explanation": "지우는 '나올 때 지갑을 안 챙겼어'라고 말했습니다."
            }
          ]
        }
      ],
      "speaking": {
        "title": "과거의 일 후회하기 & 친구에게 조언하기",
        "topic": "Bày tỏ điều hối tiếc trong quá khứ và đưa ra lời khuyên cho bạn bè",
        "prompt": "Hãy tưởng tượng bạn đang tâm sự với một người bạn thân về một việc bạn đã làm (hoặc đã không làm) trong quá khứ khiến bạn cảm thấy vô cùng tiếc nuối (ví dụ: mải chơi không học ngoại ngữ, làm việc kiệt sức không chăm lo sức khỏe, không tham gia hoạt động ngoại khóa...). Hãy sử dụng ít nhất hai cấu trúc: '-았어야/었어야 했는데' và '아무리 -아도/어도'.",
        "guide": [
          "Bước 1: Nêu rõ sự việc đáng tiếc trong quá khứ xảy ra vào thời điểm nào (어렸을 때, 대학교 다닐 때, 한국에 오기 전에).",
          "Bước 2: Sử dụng ngữ pháp '-았어야/었어야 했는데' để diễn đạt việc lẽ ra bản thân nên làm.",
          "Bước 3: Nêu hậu quả hiện tại hoặc khó khăn mà bạn đang gặp phải.",
          "Bước 4: Sử dụng '아무리 -아도/어도' và '-잖아요' để rút ra bài học kinh nghiệm và khuyên nhủ người đối diện."
        ],
        "sample": "저는 대학교에 다닐 때 전공 공부에만 신경을 쓰느라 외국어 공부를 열심히 하지 않았어요. 그때 방학마다 친구들과 함께 어학연수를 가거나 회화 연습을 좀 더 열심히 했어야 했는데 그 기회를 놓친 것이 지금도 무척 아쉬워요.\n\n졸업하고 취업을 준비할 때 외국어 성적이 부족해서 좋은 기회를 여러 번 놓쳤거든요. 지금 와서 아무리 후회해도 지난 시간은 되돌릴 수 없잖아요. 그래서 요즘은 늦었더라도 매일 아침 일찍 일어나서 꾸준히 한국어를 공부하고 있습니다. 여러분도 후회 없는 하루를 보내셨으면 좋겠어요."
      },
      "reading": {
        "title": "유학 생활을 돌아보며 (Nhìn lại quãng thời gian du học)",
        "author": "Sách giáo trình I Love Korean 4 (Trang 70)",
        "passage": "이제 한 달 후면 고향으로 돌아가야 한다. 한국을 떠날 생각을 하니까 아쉬운 일이 많다.\n그동안 나는 친구들과 자주 어울리지 못했다. 친구들이 저녁 식사를 같이 하자고 하거나 여행을 가자고 하면 귀찮아서 가지 않았다. 그때는 내가 왜 그랬을까? 친구들과 친하게 지냈어야 했는데…….\n그리고 아르바이트를 해 보지 않은 것도 조금 아쉽다. 나는 아르바이트보다 학교 공부가 중요하다고 생각해서 성적에만 신경을 썼다. 하지만 친구들은 아르바이트 경험이 한국어 공부에도 도움이 많이 되었다고 했다. 나도 아르바이트를 하면서 말하기 연습도 했어야 했는데…….\n하지만 이제는 아무리 후회해도 소용없다. 남은 시간이 길지 않지만 기회가 생기면 망설이지 않고 여러 가지 일에 도전해 보고 싶다.",
        "translation": "Chỉ còn một tháng nữa thôi là tôi phải trở về quê hương. Nghĩ đến lúc phải rời Hàn Quốc, trong lòng tôi trào dâng bao điều tiếc nuối.\nSuốt thời gian qua, tôi đã không thường xuyên giao lưu chơi đùa cùng bạn bè. Mỗi khi các bạn rủ cùng ăn tối hay rủ đi du lịch, tôi đều thấy phiền toái lười biếng nên không đi. Lúc đó sao tôi lại làm như thế nhỉ? Đáng lẽ ra tôi phải sống chan hòa, thân thiết hơn với bạn bè mới phải……\nVà việc chưa từng thử đi làm thêm cũng khiến tôi có đôi chút tiếc nuối. Tôi từng nghĩ việc học ở trường quan trọng hơn đi làm thêm nên chỉ mải bận tâm đến điểm số. Thế nhưng các bạn tôi lại bảo rằng chính trải nghiệm làm thêm đã giúp ích rất nhiều cho việc học tiếng Hàn của họ. Đáng lẽ ra tôi cũng nên vừa đi làm thêm vừa luyện tập nói tiếng Hàn nữa chứ……\nThế nhưng giờ đây, dù có hối tiếc đến mấy cũng chẳng còn ích gì nữa. Khoảng thời gian còn lại tuy không nhiều, nhưng hễ có cơ hội đến là tôi sẽ không chần chừ do dự mà nhất định muốn dấn thân thử sức với nhiều điều mới mẻ.",
        "vocabList": [
          {
            "ko": "고향으로 돌아가다",
            "vi": "trở về quê hương"
          },
          {
            "ko": "떠날 생각",
            "vi": "suy nghĩ rời đi"
          },
          {
            "ko": "어울리다",
            "vi": "giao lưu, hòa nhập, chơi chung"
          },
          {
            "ko": "귀찮다",
            "vi": "phiền toái, lười"
          },
          {
            "ko": "친하게 지내다",
            "vi": "sống thân thiết, chơi thân"
          },
          {
            "ko": "아르바이트를 하다",
            "vi": "đi làm thêm"
          },
          {
            "ko": "도움이 되다",
            "vi": "có ích, giúp ích"
          },
          {
            "ko": "망설이지 않다",
            "vi": "không chần chừ, không do dự"
          },
          {
            "ko": "도전하다",
            "vi": "dấn thân, thử thách bản thân"
          }
        ],
        "quiz": [
          {
            "id": "rq1",
            "question": "글쓴이가 유학 생활을 돌아보며 후회하는 것은 무엇입니까? (모두 고르세요)",
            "options": [
              "친구들과 자주 어울리지 않고 친하게 지내지 못한 것",
              "아르바이트를 하면서 한국어 말하기 연습을 해보지 않은 것",
              "학교 수업에 자주 결석하여 학점을 제대로 받지 못한 것",
              "고향으로 너무 일찍 돌아가게 된 것"
            ],
            "correct": 0,
            "explanation": "Tác giả nêu rõ 2 điều hối tiếc: không giao lưu thân thiết với bạn bè (친구들과 친하게 지냈어야 했는데) và không đi làm thêm để luyện nói tiếng Hàn (아르바이트를 해보지 않은 것)."
          },
          {
            "id": "rq2",
            "question": "본문의 내용과 일치하는 것은 무엇입니까?",
            "options": [
              "글쓴이는 한 달 뒤에 고향으로 돌아갈 예정이다.",
              "글쓴이는 유학 생활 동안 친구들과 자주 국내 여행을 다녔다.",
              "글쓴이는 아르바이트를 하느라 학교 공부에 신경을 쓰지 못했다.",
              "글쓴이는 남은 시간 동안 아무런 새로운 일도 시도하지 않기로 했다."
            ],
            "correct": 0,
            "explanation": "Câu mở đầu của bài đọc khẳng định: '이제 한 달 후면 고향으로 돌아가야 한다' (Chỉ còn một tháng nữa là tôi phải trở về quê hương)."
          },
          {
            "id": "rq3",
            "question": "글쓴이가 마지막 문단에서 다짐한 결심은 무엇입니까?",
            "options": [
              "남은 기간 동안 기회가 생기면 망설이지 않고 여러 일에 도전하겠다.",
              "지금이라도 학교를 휴학하고 한국에 더 머물겠다.",
              "지나간 일을 계속 반성하며 매일 후회의 일기를 쓰겠다.",
              "고향에 돌아가서 다시는 한국에 오지 않겠다."
            ],
            "correct": 0,
            "explanation": "Tác giả kết luận: '남은 시간이 길지 않지만 기회가 생기면 망설이지 않고 여러 가지 일에 도전해 보고 싶다' (Thời gian còn lại tuy không nhiều nhưng hễ có cơ hội tôi sẽ không do dự mà dấn thân thử sức)."
          }
        ]
      },
      "writing": {
        "title": "내가 후회하는 일 (Điều tôi từng hối tiếc nhất)",
        "topic": "Viết đoạn văn ngắn (150 - 250 chữ) chia sẻ về một điều bản thân từng tiếc nuối và bài học rút ra",
        "guide": [
          "Mở bài: Giới thiệu chung về quyết định hoặc sự việc trong quá khứ mà bạn nhớ nhất (살면서 누구나 크고 작은 후회를 하곤 한다).",
          "Thân bài: Kể chi tiết sự việc đó diễn ra khi nào, bạn đã lựa chọn như thế nào và đáng lẽ nên làm gì (sử dụng cấu trúc '-았어야/었어야 했는데' hoặc '하지 말았어야 했는데').",
          "Kết bài: Trình bày bài học bản thân rút ra từ kinh nghiệm đó và thái độ đối với tương lai (dùng '아무리 후회해도 소용없으니...', '앞으로는...')."
        ],
        "frame": "[Mở bài - Giới thiệu sự việc]:\n살아가면서 우리는 많은 선택을 하지만, 때로는 아쉬운 결정을 내리기도 합니다. 제가 지금까지 가장 후회하는 일은 [ ____________ ]입니다.\n\n[Thân bài - Phân tích điều đáng lẽ nên làm]:\n당시에 저는 [ ____________ ]라고 생각해서 [ ____________ ]지 못했습니다. 그때 좀 더 용기를 내어 [ ____________ ](았/었)어야 했는데, 망설이다가 좋은 기회를 놓치고 말았습니다.\n\n[Kết bài - Bài học & Quyết tâm]:\n하지만 이미 지나간 일은 아무리 후회해도 되돌릴 수 없습니다. 이번 경험을 통해 저는 앞으로 어떤 기회가 오더라도 두려워하지 않고 망설임 없이 도전하기로 결심했습니다.",
        "sample": "살아가면서 누구나 크고 작은 후회를 하곤 하지만, 제가 지금까지 가장 후회하는 일은 학창 시절에 건강 관리를 소홀히 했던 일입니다.\n\n당시에는 젊다는 이유만으로 며칠씩 밤을 새워 공부하고, 불규칙하게 식사하거나 자주 과식을 일삼았습니다. 아무리 피곤해도 젊으니까 괜찮을 거라고 자만했던 것입니다. 하지만 그렇게 과로한 탓에 결국 큰 위장병을 얻게 되었고 오랜 시간 동안 병원 치료를 받아야 했습니다. 그때 무리하지 말고 제때 밥을 챙겨 먹고 충분히 쉬었어야 했는데 몸을 돌보지 않은 것이 지금도 참 후회스럽습니다.\n\n건강은 한 번 잃고 나면 아무리 후회해도 되돌리기 어렵다는 것을 뼈저리게 느꼈습니다. '소 잃고 외양간 고친다'는 말처럼 뒤늦게 후회하기보다는, 지금부터라도 규칙적인 운동과 올바른 식습관으로 제 건강을 소중히 지켜 나가겠습니다."
      }
    },
    "9": {
      "id": "9",
      "course": "ilk4",
      "titleKo": "꿈 (선생님이 되려고 한국어를 배워요 / 장학금을 받았으면 좋겠어요)",
      "titleVi": "Ước mơ & Hoài bão (Tôi học tiếng Hàn để làm giáo viên / Giá mà tôi nhận được học bổng)",
      "topic": "꿈과 성취, 소원과 응원 (Ước mơ, Thành tựu & Lời động viên)",
      "summary": "Tổng hợp trọn vẹn 단원 9 sách I Love Korean 4 (gồm 1과 & 2과): Học cách diễn đạt mục đích ý định (-(으)려고 V), giả định điều kiện tưởng tượng (-다면), giải thích lý do người nghe chưa biết (-거든요), và gửi gắm hy vọng ước muốn (-았으면/었으면 좋겠다).",
      "grammar": [
        {
          "id": "ilk9_g1",
          "title": "V-(으)려고 V",
          "meaning": "Để / Nhằm... làm gì (chỉ mục đích, ý định)",
          "explanation": "Dùng để biểu thị mục đích hoặc ý định thực hiện một hành động nào đó ở vế sau. Vế trước là mục đích (điều muốn làm), vế sau là hành động cụ thể để hiện thực hóa mục đích đó.\n\nKhác với '-(으)러' (chỉ kết hợp được với các động từ di chuyển như 가다, 오다, 다니다), cấu trúc '-(으)려고' có thể kết hợp với HẦU HẾT mọi động từ ở vế sau. Tuy nhiên, vế sau của '-(으)려고' KHÔNG ĐƯỢC dùng câu mệnh lệnh (-(으)세요) hay rủ rê (-(으)ㅂ시다 / -자).",
          "conjugation": [
            {
              "type": "Gốc động từ kết thúc bằng Nguyên âm hoặc phụ âm 'ㄹ'",
              "rule": "+ -려고",
              "example": "가다 → 가려고, 사다 → 사려고, 만들다 → 만들려고, 살다 → 살려고"
            },
            {
              "type": "Gốc động từ kết thúc bằng Phụ âm (có patchim)",
              "rule": "+ -으려고",
              "example": "먹다 → 먹으려고, 찾다 → 찾으려고, 읽다 → 읽으려고, 찍다 → 찍으려고"
            },
            {
              "type": "Bất quy tắc ㄷ, ㅂ, ㅅ",
              "rule": "Biến đổi gốc trước khi gắn",
              "example": "듣다 → 들으려고, 돕다 → 도우려고, 짓다 → 지으려고"
            },
            {
              "type": "Lưu ý đuôi câu vế sau",
              "rule": "KHÔNG dùng câu mệnh lệnh / rủ rê",
              "example": "교과서 사려고 서점에 가자 (X) → 교과서 사러 서점에 가자 (O)"
            }
          ],
          "notes": "Nếu muốn dùng đuôi mệnh lệnh hay rủ rê khi diễn đạt mục đích, hãy dùng '-(으)려면' (nếu muốn... thì hãy...) hoặc '-(으)러 가다/오다'.",
          "examples": [
            {
              "ko": "저는 한국어 선생님이 되려고 한국어를 열심히 배우고 있어요.",
              "vi": "Tôi đang chăm chỉ học tiếng Hàn để trở thành giáo viên tiếng Hàn."
            },
            {
              "ko": "해외여행을 가려고 미리 여권과 비자를 만들었어요.",
              "vi": "Để đi du lịch nước ngoài, tôi đã làm sẵn hộ chiếu và visa từ trước."
            },
            {
              "ko": "좋아하는 가수 콘서트 티켓을 사려고 아침 일찍부터 줄을 섰어요.",
              "vi": "Tôi đã xếp hàng từ sáng sớm tinh mơ để mua vé xem concert của ca sĩ mình yêu thích."
            },
            {
              "ko": "졸업 후에 한국 기업에 취직하려고 다양한 자격증을 준비하고 있습니다.",
              "vi": "Tôi đang chuẩn bị nhiều chứng chỉ chuyên môn khác nhau để xin vào doanh nghiệp Hàn Quốc sau khi tốt nghiệp."
            }
          ],
          "quickQuiz": {
            "question": "Chọn câu viết ĐÚNG ngữ pháp nhất:",
            "options": [
              "친구에게 주려고 예쁜 선물을 샀어요.",
              "점심을 먹으려고 식당에 같이 가자.",
              "한국어를 배우려고 도서관에 오세요.",
              "살을 빼려고 매일 운동을 해라."
            ],
            "correct": 0,
            "explanation": "Vế sau của '-(으)려고' không được dùng câu rủ rê hay mệnh lệnh. Chỉ có câu '친구에게 주려고 예쁜 선물을 샀어요' (Tôi đã mua món quà xinh xắn để tặng bạn) là chia đúng cấu trúc trần thuật."
          }
        },
        {
          "id": "ilk9_g2",
          "title": "A-다면, V-ㄴ다면/는다면, N(이)라면",
          "meaning": "Nếu giả sử... thì... (giả định tình huống ít xảy ra, tưởng tượng)",
          "explanation": "Dùng để giả định một tình huống, điều kiện mà người nói cho rằng có xác suất xảy ra rất thấp trong thực tế, không có thật, hoặc là một giả định tưởng tượng mang tính giả thuyết. Thường kết hợp với các phó từ '만약(에)', '만일(에)' (giả sử, vạn nhất).\n\nKhác với '-(으)면' (dùng cho các điều kiện đời thường, khả năng xảy ra cao), cấu trúc '-다면' nhấn mạnh vào tính chất 'giả định / ước chừng'. Vế sau thường chia dạng suy đoán hoặc nguyện vọng như '-(으)ㄹ 것이다 / -(으)ㄹ 텐데 / -(으)ㄹ 텐데요'.",
          "conjugation": [
            {
              "type": "Tính từ (A)",
              "rule": "+ -다면",
              "example": "비싸다 → 비싸다면, 좋다 → 좋다면, 바쁘다 → 바쁘다면"
            },
            {
              "type": "Động từ (V) không patchim hoặc patchim 'ㄹ'",
              "rule": "+ -ㄴ다면",
              "example": "가다 → 간다면, 살다 → 산다면, 성공하다 → 성공한다면"
            },
            {
              "type": "Động từ (V) có patchim",
              "rule": "+ -는다면",
              "example": "먹다 → 먹는다면, 받다 → 받는다면, 읽다 → 읽는다면"
            },
            {
              "type": "Danh từ (N)",
              "rule": "+ -라면 / -이라면",
              "example": "학생 → 학생이라면, 친구 → 친구라면, 주말 → 주말이라면"
            },
            {
              "type": "Quá khứ giả định",
              "rule": "+ -았/었다면",
              "example": "공부했다면, 다치지 않았다면, 미리 알았다면"
            }
          ],
          "notes": "Ví dụ kinh điển: '복권에 당첨된다면' (Nếu giả sử trúng số độc đắc), '10년 전으로 돌아간다면' (Nếu được quay lại 10 năm trước), '내가 새라면' (Nếu tôi là một chú chim).",
          "examples": [
            {
              "ko": "만약 복권에 당첨된다면 부모님께 집을 사 드리고 세계 여행을 떠나고 싶어요.",
              "vi": "Nếu giả sử trúng vé số độc đắc, tôi muốn mua nhà tặng bố mẹ và lên đường đi du lịch vòng quanh thế giới."
            },
            {
              "ko": "여러분, 나이 때문에 포기하지 마세요. 끝까지 도전한다면 반드시 꿈을 이룰 수 있을 거예요.",
              "vi": "Mọi người ơi, đừng vì tuổi tác mà bỏ cuộc. Nếu kiên trì thử thách đến cùng, nhất định các bạn sẽ chạm tay tới ước mơ."
            },
            {
              "ko": "내가 만약 너라면 그렇게 힘든 일은 거절했을 거야.",
              "vi": "Nếu giả sử tôi là bạn thì tôi đã từ chối công việc vất vả dường ấy rồi."
            },
            {
              "ko": "고등학교 때 다치지 않았다면 지금쯤 축구 선수가 되었을 텐데요.",
              "vi": "Nếu hồi cấp 3 tôi không bị chấn thương thì có lẽ bây giờ tôi đã trở thành một cầu thủ bóng đá rồi."
            }
          ],
          "quickQuiz": {
            "question": "Điền dạng chia đúng của động từ '받다' (nhận): '만약 이번 학기에 장학금을 [ ________ ] 부모님의 학비 부담을 덜어 드릴 수 있을 텐데.'",
            "options": [
              "받는다면",
              "받으려고",
              "받거든요",
              "받았어야 했는데"
            ],
            "correct": 0,
            "explanation": "Động từ 받다 có patchim, khi dùng trong cấu trúc giả định điều kiện tương lai mang tính hy vọng kết hợp thành '받는다면'."
          }
        },
        {
          "id": "ilk9_g3",
          "title": "A/V-거든요",
          "meaning": "Vì... đấy ạ / mà (giải thích lý do người nghe chưa biết)",
          "explanation": "Dùng trong văn nói hàng ngày khi người nói muốn cung cấp một lý do, sự thật, hoặc thông tin nền tảng mà người nghe CHƯA BIẾT, để giải thích cho hành động/thái độ vừa được nhắc tới.\n\nKhác với '-잖아요' (nhắc lại điều người nghe ĐÃ BIẾT hoặc là sự thật hiển nhiên), '-거든요' luôn mang thông tin MỚI đối với người nghe.",
          "conjugation": [
            {
              "type": "Động từ / Tính từ (Hiện tại)",
              "rule": "+ -거든요",
              "example": "가다 → 가거든요, 예쁘다 → 예쁘거든요, 바쁘다 → 바쁘거든요, 좋아하다 → 좋아하거든요"
            },
            {
              "type": "Thì Quá khứ",
              "rule": "+ -았/었거든요",
              "example": "갔다 → 갔거든요, 먹었다 → 먹었거든요, 봤다 → 봤거든요, 잊어버렸다 → 잊어버렸거든요"
            },
            {
              "type": "Danh từ (Hiện tại)",
              "rule": "+ -(이)거든요",
              "example": "학생 → 학생이거든요, 의사 → 의사거든요, 비밀 → 비밀이거든요"
            },
            {
              "type": "Danh từ (Quá khứ)",
              "rule": "+ -였거든요 / -이었거든요",
              "example": "선생님 → 선생님이었거든요, 가수 → 가수였거든요"
            }
          ],
          "notes": "Cấu trúc này rất tự nhiên khi trả lời câu hỏi '왜?' (Tại sao?) hoặc khi mở đầu câu chuyện để tạo sự tò mò, giải thích tâm trạng vui/buồn của bản thân.",
          "examples": [
            {
              "ko": "기분이 아주 좋아 보이네요. 무슨 좋은 일 있어요? — 내일부터 휴가라서 유럽으로 여행을 가거든요.",
              "vi": "Trông bạn có vẻ rất vui. Có chuyện gì tốt lành à? — Vì ngày mai tôi bắt đầu được nghỉ phép đi du lịch châu Âu đấy mà."
            },
            {
              "ko": "어제 운전면허 시험 떨어졌어요. 시험 볼 때 너무 떨려서 출발할 때 실수를 했거든요.",
              "vi": "Hôm qua tôi thi trượt bằng lái xe rồi. Lúc thi vì run quá nên tôi đã mắc lỗi ngay lúc xuất phát đấy ạ."
            },
            {
              "ko": "이 식당에 왜 이렇게 줄이 길어요? — 유명한 가수의 부모님이 운영하시는 식당이거든요.",
              "vi": "Sao quán ăn này người ta xếp hàng dài thế? — Vì đây là quán ăn do bố mẹ một ca sĩ nổi tiếng mở đấy."
            },
            {
              "ko": "저는 수학 문제 푸는 것을 제일 좋아해요. 숫자는 거짓말을 안 하거든요.",
              "vi": "Tôi thích nhất là giải các bài toán. Bởi vì các con số chẳng bao giờ biết nói dối cả."
            }
          ],
          "quickQuiz": {
            "question": "A: '오늘 점심 같이 안 먹어요?' — B: '네, 아침을 늦게 [ ________ ] 아직 배가 안 고파요.'",
            "options": [
              "먹었거든요",
              "먹는다면",
              "먹으려고",
              "먹었으면 좋겠어요"
            ],
            "correct": 0,
            "explanation": "B đưa ra lý do mới mà A chưa biết (vì sáng nay ăn muộn) nên dùng thì quá khứ của '-거든요' là '먹었거든요'."
          }
        },
        {
          "id": "ilk9_g4",
          "title": "A/V-았으면/었으면 좋겠다",
          "meaning": "Ước gì / Giá mà / Nếu... thì tốt biết bao (bày tỏ hy vọng, mong ước)",
          "explanation": "Dùng để diễn tả một ước muốn, hy vọng hoặc mong ước tha thiết của người nói về một trạng thái, hành động chưa xảy ra trong hiện tại, hoặc hy vọng một điều tốt đẹp sẽ diễn ra trong tương lai.\n\nTương đương tiếng Việt: 'ước gì...', 'giá mà...', 'nếu... thì tốt quá'. Trong văn nói, có thể dùng dạng linh hoạt như '-았으면/었으면 해요' hoặc '-았으면/었으면 좋겠어요'.",
          "conjugation": [
            {
              "type": "Gốc kết thúc bằng nguyên âm 'ㅏ, ㅗ'",
              "rule": "+ -았으면 좋겠다",
              "example": "가다 → 갔으면 좋겠다, 받다 → 받았으면 좋겠다, 살다 → 살았으면 좋겠다"
            },
            {
              "type": "Gốc kết thúc bằng nguyên âm khác 'ㅏ, ㅗ'",
              "rule": "+ -었으면 좋겠다",
              "example": "먹다 → 먹었으면 좋겠다, 크다 → 컸으면 좋겠다, 넓다 → 넓었으면 좋겠다"
            },
            {
              "type": "Động từ kết thúc bằng '하다'",
              "rule": "+ -했으면 좋겠다",
              "example": "합격하다 → 합격했으면 좋겠다, 성공하다 → 성공했으면 좋겠다, 행복하다 → 행복했으면 좋겠다"
            },
            {
              "type": "Danh từ",
              "rule": "+ -이었으면/였으면 좋겠다",
              "example": "휴일 → 휴일이었으면 좋겠다, 방학 → 방학이었으면 좋겠다"
            }
          ],
          "notes": "Khác với '-고 싶다' (chỉ dùng cho mong muốn hành động của bản thân: 'Tôi muốn làm...'), '-았으면/었으면 좋겠다' có thể dùng cho mong muốn của ngôi thứ ba, thời tiết, hoặc các hiện tượng khách quan (ví dụ: '내일 비가 안 왔으면 좋겠어요' - Ước gì ngày mai trời không mưa).",
          "examples": [
            {
              "ko": "이번 학기에는 장학금을 꼭 받았으면 좋겠어요. 그동안 열심히 공부했거든요.",
              "vi": "Kỳ này ước gì tôi nhận được học bổng. Suốt thời gian qua tôi đã học tập rất chăm chỉ mà."
            },
            {
              "ko": "친구의 취업 면접이 잘 풀려서 이번에는 꼭 합격했으면 좋겠습니다.",
              "vi": "Mong rằng buổi phỏng vấn xin việc của bạn tôi diễn ra suôn sẻ và lần này bạn ấy sẽ đỗ."
            },
            {
              "ko": "우리 가족 모두 아프지 않고 언제나 건강하고 행복하게 살았으면 좋겠어요.",
              "vi": "Tôi ước gì tất cả thành viên trong gia đình mình không ai bị ốm đau, luôn sống thật khỏe mạnh và hạnh phúc."
            },
            {
              "ko": "주말에는 날씨가 맑아서 친구들과 한강에 피크닉을 갈 수 있었으면 좋겠어요.",
              "vi": "Ước gì cuối tuần thời tiết đẹp trời để tôi có thể cùng bạn bè đi dã ngoại ở sông Hàn."
            }
          ],
          "quickQuiz": {
            "question": "Muốn bày tỏ lời chúc thi đỗ cho bạn bè: '시험에 꼭 [ ________ ]!'",
            "options": [
              "붙었으면 좋겠어",
              "붙으려고 해",
              "붙는다면 어때",
              "붙었거든요"
            ],
            "correct": 0,
            "explanation": "Cụm '붙었으면 좋겠어' (Ước gì / Mong rằng cậu sẽ đỗ) là lời chúc và nguyện vọng chân thành gửi tới bạn bè."
          }
        }
      ],
      "vocabulary": [
        {
          "category": "꿈과 성취 (Ước mơ, mục tiêu & sự thành tựu)",
          "words": [
            {
              "ko": "꿈을 가지다",
              "hanja": "Thuần Hàn + 가지다",
              "en": "",
              "vi": "nuôi dưỡng ước mơ, ấp ủ hoài bão",
              "examples": [
                {
                  "ko": "어떤 환경에 처하든 자신만의 확고한 꿈을 가지는 것이 삶의 원동력입니다.",
                  "vi": "Dù ở trong bất kỳ hoàn cảnh nào, việc ấp ủ một ước mơ kiên định của riêng mình chính là động lực sống."
                }
              ],
              "syn": "꿈을 품다",
              "ant": "꿈을 잃다"
            },
            {
              "ko": "꿈을 이루다",
              "hanja": "Thuần Hàn + 이루다",
              "en": "",
              "vi": "thực hiện được ước mơ, chạm tay tới ước mơ",
              "examples": [
                {
                  "ko": "포기하지 않고 묵묵히 노력한 끝에 마침내 오랜 꿈을 이루었습니다.",
                  "vi": "Sau bao nỗ lực âm thầm không từ bỏ, cuối cùng tôi đã hiện thực hóa được ước mơ bấy lâu."
                }
              ],
              "syn": "꿈을 실현하다",
              "ant": "꿈을 접다"
            },
            {
              "ko": "최선을 다하다",
              "hanja": "最善 (Tối Thiện) + 다하다",
              "en": "",
              "vi": "nỗ lực hết mình, dốc toàn tâm toàn lực",
              "examples": [
                {
                  "ko": "결과에 상관없이 매 순간 최선을 다했다면 후회는 남지 않을 것입니다.",
                  "vi": "Bất kể kết quả ra sao, nếu mỗi phút giây bạn đều dốc hết sức mình thì sẽ không còn gì phải nuối tiếc."
                }
              ],
              "syn": "전력을 다하다, 온 힘을 쏟다",
              "ant": "대충하다, 소홀히 하다"
            },
            {
              "ko": "성공하다",
              "hanja": "成功 (Thành Công)",
              "en": "",
              "vi": "thành công, đạt được thành tựu",
              "examples": [
                {
                  "ko": "수많은 실패를 딛고 일어선 사람만이 진정한 의미의 성공을 거둘 수 있습니다.",
                  "vi": "Chỉ những ai biết đứng dậy sau muôn vàn thất bại mới có thể gặt hái được thành công đích thực."
                }
              ],
              "syn": "승리하다, 출세하다",
              "ant": "실패하다"
            },
            {
              "ko": "실패하다",
              "hanja": "失敗 (Thất Bại)",
              "en": "",
              "vi": "thất bại, không thành công",
              "examples": [
                {
                  "ko": "실패는 성공의 어머니라는 말처럼, 실수를 두려워하지 않는 자세가 중요합니다.",
                  "vi": "Đúng như câu nói 'thất bại là mẹ thành công', thái độ không sợ hãi sai lầm là điều vô cùng quan trọng."
                }
              ],
              "syn": "낙방하다, 좌절하다",
              "ant": "성공하다"
            },
            {
              "ko": "모으다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "gom góp, tích lũy, tiết kiệm (tiền, thông tin)",
              "examples": [
                {
                  "ko": "아르바이트를 하며 한 푼 두 푼 돈을 모아서 학비와 어학연수 비용을 마련했어요.",
                  "vi": "Vừa đi làm thêm tôi vừa chắt chiu dành dụm từng đồng để trang trải học phí và chi phí du học ngôn ngữ."
                }
              ],
              "syn": "저축하다, 수집하다",
              "ant": "쓰다, 낭비하다"
            },
            {
              "ko": "복권에 당첨되다",
              "hanja": "福券 (Phúc Khoán) + 當籤되다",
              "en": "",
              "vi": "trúng vé số, trúng xổ số",
              "examples": [
                {
                  "ko": "만약 복권에 당첨된다면 어려운 이웃을 돕는 장학 재단을 설립하고 싶어요.",
                  "vi": "Nếu giả sử trúng vé số, tôi muốn thành lập một quỹ học bổng giúp đỡ những hoàn cảnh khó khăn."
                }
              ],
              "syn": "로또에 당첨되다",
              "ant": "낙첨되다 (trượt vé số)"
            },
            {
              "ko": "투명 인간",
              "hanja": "透明人間 (Thấu Minh Nhân Gian)",
              "en": "",
              "vi": "người vô hình, người tàng hình",
              "examples": [
                {
                  "ko": "어렸을 때는 하루만이라도 투명 인간이 되어 마음껏 돌아다니고 싶다는 상상을 하곤 했어요.",
                  "vi": "Hồi bé tôi thường tưởng tượng giá như được làm người vô hình chỉ một ngày để tự do bay nhảy khắp nơi."
                }
              ],
              "syn": "보이지 않는 사람",
              "ant": ""
            },
            {
              "ko": "공모전",
              "hanja": "公募展 (Công Mộ Triển)",
              "en": "",
              "vi": "cuộc thi sáng tác, triển lãm dự thi",
              "examples": [
                {
                  "ko": "작가가 되기 위해 해마다 신춘문예 공모전에 끊임없이 작품을 출품했습니다.",
                  "vi": "Để trở thành nhà văn, năm nào tôi cũng không ngừng gửi tác phẩm tham dự các cuộc thi sáng tác văn học mùa xuân."
                }
              ],
              "syn": "경진대회, 콘테스트",
              "ant": ""
            },
            {
              "ko": "연기하다",
              "hanja": "演技 (Diễn Kỹ)",
              "en": "",
              "vi": "diễn xuất, đóng phim, đóng kịch",
              "examples": [
                {
                  "ko": "그 배우는 주인공의 복잡한 내면 심리를 완벽하게 연기해서 찬사를 받았습니다.",
                  "vi": "Nam diễn viên ấy đã nhận được vô vàn lời khen ngợi nhờ diễn xuất hoàn hảo tâm lý nội tâm phức tạp của nhân vật chính."
                }
              ],
              "syn": "역할을 맡다",
              "ant": ""
            },
            {
              "ko": "출연하다",
              "hanja": "出演 (Xuất Diễn)",
              "en": "",
              "vi": "xuất hiện, tham gia diễn xuất (phim, kịch, show)",
              "examples": [
                {
                  "ko": "인기 예능 프로그램에 게스트로 출연하면서 대중적인 인지도를 크게 높였어요.",
                  "vi": "Bằng việc xuất hiện với tư cách khách mời trong chương trình giải trí ăn khách, anh ấy đã nâng cao đáng kể độ nhận diện trong công chúng."
                }
              ],
              "syn": "등장하다, 나오다",
              "ant": "하차하다 (rút khỏi show)"
            },
            {
              "ko": "오디션",
              "hanja": "Gốc tiếng Anh (Audition)",
              "en": "",
              "vi": "buổi thử giọng, thi tuyển diễn viên (Audition)",
              "examples": [
                {
                  "ko": "아이돌 가수가 되기 위해 수십 번의 오디션을 보며 춤과 노래를 갈고닦았습니다.",
                  "vi": "Để trở thành ca sĩ thần tượng, cô ấy đã tham gia hàng chục buổi thử giọng và ngày đêm rèn giũa vũ đạo cùng giọng hát."
                }
              ],
              "syn": "선발 심사",
              "ant": ""
            },
            {
              "ko": "마라톤",
              "hanja": "Gốc tiếng Anh (Marathon)",
              "en": "",
              "vi": "chạy marathon, cuộc đua bền bỉ",
              "examples": [
                {
                  "ko": "인생은 100미터 단거리 달리기가 아니라 42.195km를 달리는 마라톤과 같습니다.",
                  "vi": "Đời người không phải cuộc chạy nước rút 100 mét mà giống như một chặng đua marathon dài 42,195 km bền bỉ."
                }
              ],
              "syn": "장거리 경주",
              "ant": "단거리 달리기"
            }
          ]
        },
        {
          "category": "소원과 운, 응원 (Điều ước, vận may & lời động viên)",
          "words": [
            {
              "ko": "소원을 빌다",
              "hanja": "所願 (Sở Nguyện) + 빌다",
              "en": "",
              "vi": "cầu nguyện, ước điều ước",
              "examples": [
                {
                  "ko": "추석날 밤 하늘에 뜬 둥근 보름달을 바라보며 가족의 평안을 비는 소원을 빌었습니다.",
                  "vi": "Vào đêm Trung thu, ngắm vầng trăng tròn vành vạnh trên bầu trời, tôi đã chắp tay cầu chúc cho gia đình luôn bình an."
                }
              ],
              "syn": "기도하다, 염원하다",
              "ant": ""
            },
            {
              "ko": "기대되다",
              "hanja": "期待 (Kỳ Đãi) + 되다",
              "en": "",
              "vi": "được mong đợi, đầy háo hức, trông đợi",
              "examples": [
                {
                  "ko": "새로운 학기가 시작되면 어떤 좋은 친구들을 만나게 될지 무척 기대돼요.",
                  "vi": "Khi học kỳ mới bắt đầu, tôi cảm thấy vô cùng háo hức mong chờ xem mình sẽ được gặp những người bạn tuyệt vời nào."
                }
              ],
              "syn": "손꼽아 기다리다, 설레다",
              "ant": "실망스럽다"
            },
            {
              "ko": "떨리다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "run rẩy, hồi hộp, bồn chồn (tim, giọng, chân tay)",
              "examples": [
                {
                  "ko": "수백 명의 관중 앞에서 첫 발표를 하려니 가슴이 쿵쾅쿵쾅 뛰고 다리가 떨렸어요.",
                  "vi": "Đứng trước hàng trăm khán giả để chuẩn bị thuyết trình bài đầu tiên, tim tôi đập thình thịch và chân tay run bắn lên."
                }
              ],
              "syn": "긴장되다, 가슴이 떨리다",
              "ant": "태연하다, 침착하다"
            },
            {
              "ko": "부럽다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "ngưỡng mộ, thèm muốn, ghen tị (tích cực)",
              "examples": [
                {
                  "ko": "자신의 꿈을 일찍 발견하고 흔들림 없이 나아가는 친구의 모습이 정말 부러워요.",
                  "vi": "Tôi thực sự rất ngưỡng mộ hình ảnh người bạn sớm tìm thấy ước mơ của mình và vững bước tiến lên không chút dao động."
                }
              ],
              "syn": "선망하다",
              "ant": "안쓰럽다"
            },
            {
              "ko": "운이 좋다",
              "hanja": "運 (Vận) + 좋다",
              "en": "",
              "vi": "may mắn, số đỏ, gặp vận may",
              "examples": [
                {
                  "ko": "어려운 시험이었지만 평소 열심히 복습했던 부분에서 문제가 많이 나와서 운이 좋았어요.",
                  "vi": "Dù là một bài thi khó nhưng tôi rất may mắn vì đề ra trúng ngay vào những phần mình ôn tập kỹ lưỡng."
                }
              ],
              "syn": "행운이 따르다, 재수가 좋다",
              "ant": "운이 나쁘다, 불운하다"
            },
            {
              "ko": "장학금을 받다",
              "hanja": "奬學金 (Tưởng Học Kim) + 받다",
              "en": "",
              "vi": "nhận học bổng",
              "examples": [
                {
                  "ko": "지난 학기 학점 관리를 잘해서 이번에 성적 우수 장학금을 받게 되었습니다.",
                  "vi": "Nhờ duy trì điểm số tốt trong học kỳ trước mà đợt này tôi đã vinh dự nhận được học bổng xuất sắc."
                }
              ],
              "syn": "장학생으로 선발되다",
              "ant": ""
            },
            {
              "ko": "바리스타",
              "hanja": "Gốc Ý (Barista)",
              "en": "",
              "vi": "chuyên gia pha chế cà phê (Barista)",
              "examples": [
                {
                  "ko": "커피 향을 사랑해서 전문 바리스타 자격증을 취득한 뒤 나만의 아늑한 카페를 열었어요.",
                  "vi": "Vì yêu hương thơm cà phê nên sau khi thi đỗ chứng chỉ barista chuyên nghiệp, tôi đã mở một quán cà phê ấm cúng của riêng mình."
                }
              ],
              "syn": "커피 조리사",
              "ant": ""
            },
            {
              "ko": "자격증을 따다",
              "hanja": "資格證 (Tư Cách Chứng) + 따다",
              "en": "",
              "vi": "thi lấy bằng, đạt chứng chỉ chuyên môn",
              "examples": [
                {
                  "ko": "취업 준비생들은 어학 성적뿐만 아니라 전공 관련 국가 공인 자격증을 따려고 애씁니다.",
                  "vi": "Các bạn sinh viên chuẩn bị đi làm không chỉ dốc sức lấy điểm ngoại ngữ mà còn cố thi lấy các chứng chỉ quốc gia liên quan đến chuyên ngành."
                }
              ],
              "syn": "자격증을 취득하다",
              "ant": ""
            },
            {
              "ko": "속상하다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "đau lòng, buồn bực, rầu rĩ",
              "examples": [
                {
                  "ko": "열심히 준비한 면접에서 떨어져서 속상하겠지만 훌훌 털고 다시 일어나길 바라요.",
                  "vi": "Dù biết bạn rất buồn lòng vì trượt phỏng vấn đã chuẩn bị bao ngày, nhưng mong bạn sớm gạt bỏ nỗi buồn để đứng dậy bước tiếp."
                }
              ],
              "syn": "마음이 상하다, 답답하다",
              "ant": "후련하다, 기쁘다"
            }
          ]
        },
        {
          "category": "Đọc hiểu & Biểu hiện TOPIK II (읽고 쓰기 & 고급 확장)",
          "words": [
            {
              "ko": "한국학",
              "hanja": "韓國學 (Hàn Quốc Học)",
              "en": "",
              "vi": "ngành Hàn Quốc học",
              "examples": [
                {
                  "ko": "외국인 유학생으로서 한국학을 전공하여 본국과 한국 간의 가교 역할을 하고 싶습니다.",
                  "vi": "Là một du học sinh quốc tế theo học chuyên ngành Hàn Quốc học, tôi mong muốn trở thành chiếc cầu nối giữa quê hương và Hàn Quốc."
                }
              ],
              "syn": "한국 연구",
              "ant": ""
            },
            {
              "ko": "마치다",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "hoàn thành, kết thúc, xong xuôi",
              "examples": [
                {
                  "ko": "한국에서 어학 과정을 무사히 마치고 나면 대학원에 진학해 연구를 이어갈 예정입니다.",
                  "vi": "Sau khi hoàn thành thuận lợi khóa đào tạo ngôn ngữ tại Hàn Quốc, tôi dự định học tiếp lên cao học để tiếp tục nghiên cứu."
                }
              ],
              "syn": "끝내다, 수료하다, 완료하다",
              "ant": "시작하다"
            },
            {
              "ko": "거짓말",
              "hanja": "Thuần Hàn",
              "en": "",
              "vi": "lời nói dối, sự giả dối",
              "examples": [
                {
                  "ko": "수학과 과학의 세계에서는 오직 객관적인 데이터만이 진실을 말할 뿐 거짓말이 통하지 않습니다.",
                  "vi": "Trong thế giới toán học và khoa học, chỉ có dữ liệu khách quan mới phản ánh sự thật chứ lời nói dối không bao giờ có chỗ đứng."
                }
              ],
              "syn": "거짓, 허위",
              "ant": "진실, 참말"
            },
            {
              "ko": "분야",
              "hanja": "分野 (Phân Dã)",
              "en": "",
              "vi": "lĩnh vực, mảng chuyên môn",
              "examples": [
                {
                  "ko": "자신이 가장 열정을 느낄 수 있는 전문 분야를 찾아 깊이 있게 파고들어야 전문가가 됩니다.",
                  "vi": "Phải tìm ra được lĩnh vực chuyên môn mà bản thân say mê nhất để nghiên cứu sâu thì mới trở thành chuyên gia được."
                }
              ],
              "syn": "영역, 부문",
              "ant": ""
            },
            {
              "ko": "현실",
              "hanja": "現實 (Hiện Thực)",
              "en": "",
              "vi": "hiện thực, thực tế",
              "examples": [
                {
                  "ko": "꿈과 이상을 좇는 것도 좋지만, 냉혹한 현실을 직시하는 지혜도 반드시 병행되어야 합니다.",
                  "vi": "Theo đuổi ước mơ và lý tưởng là điều tốt, nhưng trí tuệ biết đối diện thẳng thắn với hiện thực khắc nghiệt cũng bắt buộc phải song hành."
                }
              ],
              "syn": "실제, 현주소",
              "ant": "이상 (lý tưởng), 꿈"
            },
            {
              "ko": "평범하다",
              "hanja": "平凡 (Bình Phàm)",
              "en": "",
              "vi": "bình dị, bình thường, khiêm nhường",
              "examples": [
                {
                  "ko": "매일 반복되는 평범한 일상 속에서도 소소한 행복을 발견하는 사람이 진정 지혜로운 사람입니다.",
                  "vi": "Người biết tìm thấy niềm hạnh phúc giản đơn ngay trong cuộc sống thường nhật lặp đi lặp lại mới thực là người thông tuệ."
                }
              ],
              "syn": "보통이다, 무난하다",
              "ant": "비범하다 (phi phàm), 특별하다"
            },
            {
              "ko": "뜻이 있는 곳에 길이 있다",
              "hanja": "Tục ngữ tiếng Hàn (속담)",
              "en": "",
              "vi": "Nơi nào có ý chí, nơi đó có con đường (tục ngữ)",
              "examples": [
                {
                  "ko": "'뜻이 있는 곳에 길이 있다'는 속담처럼, 간절한 목표가 있다면 험난한 장애물도 헤쳐 나갈 수 있습니다.",
                  "vi": "Đúng như câu tục ngữ 'nơi nào có ý chí nơi đó có con đường', hễ có mục tiêu tha thiết thì chướng ngại vật hiểm trở mấy cũng vượt qua."
                }
              ],
              "syn": "유지자사경성 (有志者事竟成)",
              "ant": ""
            },
            {
              "ko": "시작이 반이다",
              "hanja": "Tục ngữ tiếng Hàn (속담)",
              "en": "",
              "vi": "Vạn sự khởi đầu nan / Bắt đầu là đã xong một nửa (tục ngữ)",
              "examples": [
                {
                  "ko": "망설이지 말고 첫 발걸음을 떼세요. 옛말에 '시작이 반이다'라고 하잖아요.",
                  "vi": "Đừng do dự mà hãy bước bước chân đầu tiên đi. Các cụ xưa chẳng phải bảo 'bắt đầu là đã xong một nửa' sao."
                }
              ],
              "syn": "첫걸음이 중요하다",
              "ant": ""
            },
            {
              "ko": "천 리 길도 한 걸음부터",
              "hanja": "Tục ngữ tiếng Hàn (속담)",
              "en": "",
              "vi": "Đường dài ngàn dặm bắt đầu từ một bước chân (tục ngữ)",
              "examples": [
                {
                  "ko": "원대한 목표일수록 조급해하지 말고 매일 작은 실천을 쌓아야 해요. '천 리 길도 한 걸음부터'입니다.",
                  "vi": "Mục tiêu càng vĩ đại thì càng không được nóng vội mà phải tích lũy từng hành động nhỏ mỗi ngày. 'Đường dài ngàn dặm bắt đầu từ một bước chân'."
                }
              ],
              "syn": "티끌 모아 태산",
              "ant": ""
            },
            {
              "ko": "고진감래",
              "hanja": "苦盡甘來 (Khổ Tận Cam Lai)",
              "en": "",
              "vi": "Khổ tận cam lai (Hết khổ ải sẽ đến ngày gặt hái ngọt bùi)",
              "examples": [
                {
                  "ko": "고진감래라더니, 오랜 인내와 고난의 시간을 견뎌낸 끝에 드디어 꿈꾸던 무대에 서게 되었습니다.",
                  "vi": "Đúng là khổ tận cam lai, sau bao năm kiên trì chịu đựng gian khó, cuối cùng tôi đã được đứng trên sân khấu mơ ước."
                }
              ],
              "syn": "인내는 쓰나 그 열매는 달다",
              "ant": ""
            },
            {
              "ko": "결실을 맺다",
              "hanja": "結實 (Kết Thực) + 맺다",
              "en": "",
              "vi": "đơm hoa kết trái, gặt hái quả ngọt (thành công)",
              "examples": [
                {
                  "ko": "여러분의 땀과 정성이 담긴 노력이 이번 시험에서 값진 결실을 맺기를 진심으로 기원합니다.",
                  "vi": "Tôi chân thành cầu chúc cho những nỗ lực chan chứa mồ hôi và tâm huyết của các bạn sẽ đơm hoa kết trái ngọt ngào trong kỳ thi lần này."
                }
              ],
              "syn": "성과를 거두다, 열매를 맺다",
              "ant": "수포로 돌아가다 (thành công cốc)"
            },
            {
              "ko": "날개를 달다",
              "hanja": "Quán dụng ngữ (TOPIK)",
              "en": "",
              "vi": "chắp thêm đôi cánh, tạo bước đà phát triển vượt bậc",
              "examples": [
                {
                  "ko": "유창한 외국어 구사 능력은 여러분의 꿈에 날개를 달아 줄 것입니다.",
                  "vi": "Khả năng sử dụng ngoại ngữ lưu loát sẽ chắp thêm đôi cánh cho ước mơ của các bạn bay cao."
                }
              ],
              "syn": "호랑이에 날개를 달다 (như hổ mọc thêm cánh)",
              "ant": ""
            }
          ]
        }
      ],
      "dialogues": [
        {
          "id": "d1",
          "title": "Đoạn thoại 1: Phỏng vấn nhà văn Yu-jin & Không từ bỏ vì tuổi tác (1과 말하기)",
          "situation": "Người dẫn chương trình trò chuyện cùng nhà văn Yu-jin — người bắt đầu viết văn ở tuổi 40 sau nhiều lần thất bại nhưng cuối cùng đã thành công rực rỡ và trở thành tấm gương truyền cảm hứng.",
          "turns": [
            {
              "speaker": "사회자",
              "ko": "오늘은 베스트셀러 작가 유진 씨와 함께 이야기를 나누고 있는데요. 유진 씨는 다소 늦은 나이에 작가가 되셨지요?",
              "vi": "Hôm nay chúng ta đang có cuộc trò chuyện cùng tác giả sách bán chạy Yu-jin. Chị Yu-jin, nghe nói chị chạm ngõ văn chương và trở thành nhà văn ở độ tuổi khá muộn phải không ạ?"
            },
            {
              "speaker": "유진",
              "ko": "네, 일반 회사에 평범하게 다니다가 40대부터 글을 쓰기 시작했어요.",
              "vi": "Vâng, trước đây tôi đi làm công sở bình thường, mãi đến khi bước sang tuổi 40 tôi mới bắt đầu đặt bút viết văn."
            },
            {
              "speaker": "사회자",
              "ko": "처음 문단에 데뷔하실 때는 많이 힘들었다고 들었습니다.",
              "vi": "Tôi nghe nói thời gian đầu khi mới chập chững bước vào giới văn nghệ, chị đã gặp rất nhiều khó khăn."
            },
            {
              "speaker": "유진",
              "ko": "네, 작가가 되려고 다양한 신춘문예 공모전에 참가했지만 몇 년 동안 계속 실패했거든요.",
              "vi": "Vâng, để trở thành nhà văn, tôi đã nộp tác phẩm dự thi rất nhiều cuộc thi sáng tác nhưng suốt mấy năm liền đều liên tục bị đánh trượt đấy ạ."
            },
            {
              "speaker": "사회자",
              "ko": "하지만 결코 굴하지 않고 결국 성공해서 지금은 가장 주목받는 작가가 되셨네요. 미래의 작가를 꿈꾸는 후배들에게 조언 한 말씀 부탁드립니다.",
              "vi": "Thế nhưng chị đã kiên cường không chịu khuất phục và rốt cuộc đã thành công, trở thành một nhà văn sáng giá. Xin chị gửi gắm đôi lời khuyên tới các bạn trẻ đang ấp ủ ước mơ trở thành nhà văn."
            },
            {
              "speaker": "유진",
              "ko": "여러분, 나이나 주변의 시선 때문에 꿈을 포기하지 마세요. 실패를 두려워하지 않고 계속 도전한다면 언젠가 반드시 꿈을 이룰 수 있을 거예요.",
              "vi": "Các bạn ơi, xin đừng vì tuổi tác hay ánh nhìn của những người xung quanh mà buông xuôi ước mơ. Nếu không sợ hãi thất bại và kiên trì thử thách đến cùng, nhất định một ngày nào đó các bạn sẽ chạm tay tới ước mơ của đời mình."
            }
          ],
          "notes": "Câu nói '계속 도전한다면 꿈을 이룰 수 있을 거예요' sử dụng cấu trúc '-ㄴ다면' để truyền tải niềm tin vững chắc vào sự kiên trì nỗ lực.",
          "comprehensionQuiz": [
            {
              "question": "유진 씨에 대한 설명으로 맞는 것은 무엇입니까?",
              "options": [
                "회사에 다니다가 40대부터 글을 쓰기 시작했다.",
                "어렸을 때부터 공모전에 나가서 바로 1등을 했다.",
                "처음부터 유명한 작가가 되어 전혀 힘들지 않았다.",
                "젊은 나이에 이미 모든 꿈을 이루고 은퇴했다."
              ],
              "correct": 0,
              "explanation": "유진 씨는 '회사에 다니다가 40대부터 글을 쓰기 시작했어요'라고 답변했습니다."
            },
            {
              "question": "유진 씨가 후배들에게 전한 핵심 메시지는 무엇입니까?",
              "options": [
                "나이 때문에 포기하지 말고 끝까지 도전하라.",
                "작가가 되려면 글보다 회사업무를 먼저 배워라.",
                "실패를 한 번이라도 겪으면 진로를 바꿔야 한다.",
                "유명해지기 전까지는 공모전에 나가지 마라."
              ],
              "correct": 0,
              "explanation": "유진 씨는 '여러분, 나이 때문에 포기하지 마세요. 계속 도전한다면 꿈을 이룰 수 있을 거예요'라고 격려했습니다."
            }
          ]
        },
        {
          "id": "d2",
          "title": "Đoạn thoại 2: Thi bằng lái xe, sự run sợ & Lời an ủi động viên (2과 말하기)",
          "situation": "Min-jun hỏi thăm Eva về kết quả kỳ thi sát hạch lái xe ngày hôm qua. Eva tiếc nuối vì trượt do quá run, Min-jun chia sẻ về sự may mắn của bản thân và gửi lời động viên chân thành tới bạn.",
          "turns": [
            {
              "speaker": "민준",
              "ko": "에바, 어제 운전면허 도로주행 시험 봤지? 합격했어?",
              "vi": "Eva, hôm qua cậu thi sát hạch lái xe ngoài đường trường đúng không? Có đỗ không?"
            },
            {
              "speaker": "에바",
              "ko": "아니, 안타깝게도 떨어졌어. 시험 볼 때 너무 떨려서 출발할 때 실수를 했거든.",
              "vi": "Không, tiếc là mình trượt rồi. Lúc thi run quá nên ngay lúc xuất phát mình đã mắc lỗi đấy mà."
            },
            {
              "speaker": "민준",
              "ko": "주말마다 연습 많이 했는데 떨어져서 정말 속상하겠다.",
              "vi": "Cuối tuần nào cậu cũng dày công tập luyện thế mà bị trượt chắc buồn lắm."
            },
            {
              "speaker": "에바",
              "ko": "응, 좀 아쉬워. 그런데 너도 어제 운전면허 시험 봤다고 했지? 넌 어떻게 됐어? 합격했어?",
              "vi": "Ừ, mình thấy hơi tiếc. Cơ mà cậu cũng bảo hôm qua đi thi bằng lái xe nhỉ? Kết quả thế nào rồi? Cậu có đỗ không?"
            },
            {
              "speaker": "민준",
              "ko": "응, 난 운이 좀 좋았어. 평소 연습할 때는 T자 주차를 잘 못했는데 그날은 이상하게 잘 됐거든.",
              "vi": "Ừ, mình gặp may một chút. Bình thường lúc luyện tập mình lùi đỗ xe chữ T kém lắm, thế mà hôm thi chẳng hiểu sao lại làm ngon ơ."
            },
            {
              "speaker": "에바",
              "ko": "우와, 정말 부럽다! 나도 다음 시험에는 꼭 한 번에 붙었으면 좋겠어.",
              "vi": "Oa, ghen tị với cậu quá đi! Ước gì lần thi tới mình cũng đỗ ngay từ lần đầu."
            },
            {
              "speaker": "민준",
              "ko": "너무 걱정하지 마. 넌 실력이 충분하니까 다음에는 긴장만 덜하면 반드시 붙을 거야!",
              "vi": "Đừng lo lắng quá. Kỹ năng của cậu vững lắm rồi, lần tới chỉ cần bớt căng thẳng là nhất định sẽ đỗ thôi!"
            }
          ],
          "notes": "Cụm '속상하겠다' là cách an ủi thấu hiểu tâm lý kinh điển trong tiếng Hàn, dịch là 'chắc bạn buồn lòng/khó chịu lắm'.",
          "comprehensionQuiz": [
            {
              "question": "에바가 운전면허 시험에서 떨어진 이유는 무엇입니까?",
              "options": [
                "너무 떨려서 출발할 때 실수를 해서",
                "연습을 전혀 하지 않고 시험장에 가서",
                "차가 고장 나서 주행을 못 해서",
                "시험 날짜와 시간을 착각해서"
              ],
              "correct": 0,
              "explanation": "에바는 '너무 떨려서 출발할 때 실수를 했거든'이라고 이유를 밝혔습니다."
            },
            {
              "question": "민준이가 시험에 합격할 수 있었던 비결은 무엇입니까?",
              "options": [
                "운이 좋아서 평소 못하던 주차가 잘 되었다.",
                "에바보다 운전 학원을 1년 더 오래 다녔다.",
                "감독관이 출발할 때 옆에서 도와주었다.",
                "시험을 여러 번 봐서 익숙해졌다."
              ],
              "correct": 0,
              "explanation": "민준은 '난 운이 좀 좋았어. 연습할 때는 주차를 잘 못했는데 그날은 잘 됐거든'이라고 말했습니다."
            }
          ]
        }
      ],
      "speaking": {
        "title": "나의 소중한 꿈 소개하기 & 친구에게 따뜻한 응원 건네기",
        "topic": "Giới thiệu về ước mơ tương lai của bản thân và gửi lời động viên tới bạn bè",
        "prompt": "Hãy chuẩn bị một bài nói ngắn (khoảng 1-2 phút) chia sẻ về: 1) Ước mơ lớn nhất của bạn trong tương lai là gì? 2) Bạn đang làm gì ở hiện tại để hiện thực hóa ước mơ đó (sử dụng cấu trúc 'V-(으)려고')? 3) Giả sử bạn đạt được ước mơ đó thì cuộc sống sẽ thay đổi ra sao (dùng cấu trúc '-다면')? 4) Gửi lời chúc hoặc ước nguyện tốt lành tới mọi người xung quanh (dùng '-았으면/었으면 좋겠다').",
        "guide": [
          "Mở đầu: Nêu rõ ước mơ của bạn (저는 장래에 한국과 베트남을 잇는 무역 전문가 / 통역사가 되는 것이 꿈입니다).",
          "Hiện tại: Nêu kế hoạch hành động cụ thể với '-(으)려고' (꿈을 이루려고 매일 단어를 외우고 경제 뉴스를 읽고 있습니다).",
          "Giả định: Dùng '-다면' để phác họa bức tranh tương lai tươi đẹp (만약 전문가가 된다면 양국 기업 간의 교류에 크게 기여하고 싶습니다).",
          "Kết bài: Lời chúc chân thành với '-았으면 좋겠습니다' (모두가 꿈을 향해 나아가는 과정에서 지치지 않고 힘을 냈으면 좋겠습니다)."
        ],
        "sample": "여러분, 안녕하세요? 제 오랜 꿈은 한국과 베트남 양국의 문화와 경제를 잇는 훌륭한 통역사가 되는 것입니다.\n\n이 꿈을 이루려고 저는 매일 아침 일찍 일어나서 한국어 뉴스를 듣고 고급 어휘를 꾸준히 암기하고 있거든요. 혼자 공부하다 보면 지치거나 포기하고 싶을 때도 있지만, '뜻이 있는 곳에 길이 있다'는 속담을 되새기며 마음을 다잡곤 합니다.\n\n만약 제가 앞으로 능력을 인정받는 전문 통역사가 된다면, 단순히 말을 옮기는 것에 그치지 않고 두 나라 사람들의 마음을 따뜻하게 이어 주는 진정한 가교가 되고 싶어요. 그리고 저뿐만 아니라 지금 각자의 자리에서 최선을 다하고 있는 우리 친구들 모두가 소망하는 꿈을 멋지게 이루었으면 좋겠습니다. 감사합니다!"
      },
      "reading": {
        "title": "당신은 어떤 꿈을 가지고 있나요? (Bạn đang ấp ủ ước mơ gì?)",
        "author": "Sách giáo trình I Love Korean 4 (Trang 140)",
        "passage": "사람들은 저마다 가슴속에 자신만의 소중한 꿈을 품고 살아갑니다. 여기 서로 다른 배경과 목표를 가진 세 젊은이의 이야기를 소개합니다.\n\n[아딜라 (22세, 말레이시아)]\n\"고등학교 때 룸메이트가 한국 사람이었어요. 그래서 한국에 관심을 갖게 되었고 잠깐 여행하러 왔다가 대학교에 입학해서 한국학을 전공하고 있어요. 한국에 대해 더 많이 알고 싶어졌거든요. 공부를 마치고 고향에 돌아가면 대학에서 학생들에게 한국어를 가르쳤으면 좋겠어요.\"\n\n[미아 (21세, 독일)]\n\"저는 대학교에서 수학을 공부하고 있어요. 친구들은 왜 그렇게 골치 아프고 어려운 수학을 공부하느냐고 묻지만, 전 복잡한 문제를 풀 때 세상에서 제일 행복해요. 숫자는 절대 거짓말을 안 하거든요. 대학을 졸업한 후에도 대학원에 진학해서 평생 계속 이 분야를 연구하고 싶어요.\"\n\n[김민준 (23세, 한국)]\n\"“꿈을 가진 사람만이 꿈을 이룰 수 있다.” 저는 이 격언을 참 좋아해요. 사람에게는 간절히 생각하는 것을 현실로 만들어 내는 위대한 힘이 있으니까요. 하지만 꿈이 꼭 거창하고 클 필요는 없다고 생각해요. 작고 평범한 꿈도 다 나름대로 소중한 의미가 있기 때문이죠. 그래서 저는 그냥 성실하게 일하는 평범한 회사원이 되고 싶어요. 그리고 우리 가족 모두 아프지 않고 건강하고 행복하게 살았으면 좋겠어요.\"",
        "translation": "Mỗi người chúng ta đều sống và ấp ủ trong tim những ước mơ trân quý của riêng mình. Dưới đây là câu chuyện của ba bạn trẻ với những hoàn cảnh và đích đến khác nhau:\n\n[Adilah (22 tuổi, Malaysia)]\n\"Hồi học cấp ba, bạn cùng phòng ký túc xá của tôi là một người bạn Hàn Quốc. Nhờ đó mà tôi bắt đầu dành sự quan tâm đặc biệt cho xứ sở kim chi. Ban đầu tôi chỉ sang đây du lịch ngắn ngày, thế rồi cơ duyên đưa đẩy khiến tôi nộp đơn thi đỗ vào đại học và hiện đang theo học chuyên ngành Hàn Quốc học. Bởi vì tôi ngày càng muốn tìm hiểu sâu sắc hơn về đất nước và con người nơi đây mà. Sau khi hoàn thành việc học và trở về quê hương, ước gì tôi có thể đứng trên giảng đường đại học để giảng dạy tiếng Hàn cho các thế hệ sinh viên tiếp theo.\"\n\n[Mia (21 tuổi, Đức)]\n\"Hiện tại tôi đang theo học ngành Toán học tại trường đại học. Bạn bè xung quanh ai cũng thắc mắc tại sao tôi lại đâm đầu vào ngành toán vừa hóc búa vừa nhức đầu đến thế, nhưng thú thật mỗi khi tự tay giải được một bài toán hóc búa là khoảnh khắc tôi cảm thấy hạnh phúc nhất trên đời. Bởi vì các con số chẳng bao giờ biết dối lừa cả. Sau khi tốt nghiệp đại học, tôi tha thiết muốn học tiếp lên bậc cao học để gắn bó trọn đời với công việc nghiên cứu trong lĩnh vực này.\"\n\n[Kim Min-jun (23 tuổi, Hàn Quốc)]\n\"“Chỉ những ai dám ước mơ mới có thể chạm tay tới ước mơ.” Tôi vô cùng tâm đắc câu danh ngôn này. Bởi lẽ bên trong mỗi con người luôn tiềm ẩn một nguồn sức mạnh kỳ diệu giúp biến những khát khao cháy bỏng thành hiện thực. Thế nhưng, tôi lại cho rằng ước mơ đâu nhất thiết cứ phải to tát, vĩ đại. Những ước mơ bình dị, nhỏ bé cũng đều mang trong mình những giá trị và ý nghĩa vô giá. Chính vì vậy, ước mơ của tôi chỉ đơn giản là trở thành một nhân viên công sở cần mẫn, chăm chỉ. Và giá như tất cả những người thân yêu trong gia đình tôi đều luôn khỏe mạnh, không ốm đau và cùng nhau sống một đời thật an yên hạnh phúc.\"",
        "vocabList": [
          {
            "ko": "한국학을 전공하다",
            "vi": "theo học chuyên ngành Hàn Quốc học"
          },
          {
            "ko": "공부를 마치다",
            "vi": "hoàn thành việc học tập"
          },
          {
            "ko": "숫자는 거짓말을 안 하다",
            "vi": "các con số không bao giờ biết nói dối"
          },
          {
            "ko": "대학원에 진학하다",
            "vi": "học tiếp lên bậc cao học"
          },
          {
            "ko": "분야를 연구하다",
            "vi": "nghiên cứu trong một lĩnh vực"
          },
          {
            "ko": "생각하는 것을 현실로 만들다",
            "vi": "biến điều mình suy nghĩ thành hiện thực"
          },
          {
            "ko": "거창하다",
            "vi": "to tát, hoành tráng, vĩ đại"
          },
          {
            "ko": "평범한 회사원",
            "vi": "nhân viên văn phòng bình thường"
          },
          {
            "ko": "행복하게 살다",
            "vi": "sống một cuộc đời hạnh phúc"
          }
        ],
        "quiz": [
          {
            "id": "rq1",
            "question": "본문의 내용으로 보아 빈칸에 들어갈 글 전체의 제목으로 가장 알맞은 것은 무엇입니까?",
            "options": [
              "당신은 어떤 꿈을 가지고 있나요?",
              "새해 소원을 빌어 보세요!",
              "앞으로 기대되는 유망한 직업은 무엇일까요?",
              "유학 생활에서 실패하지 않는 비결"
            ],
            "correct": 0,
            "explanation": "Bài đọc tổng hợp chia sẻ của 3 bạn trẻ về ước mơ của họ, do đó tiêu đề chuẩn theo SGK là '당신은 어떤 꿈을 가지고 있나요?' (Bạn đang có ước mơ gì?)."
          },
          {
            "id": "rq2",
            "question": "본문의 내용과 일치하지 않는 것은 무엇입니까?",
            "options": [
              "아딜라는 고향에 돌아가 대학에서 한국어를 가르치고 싶어 한다.",
              "미아는 숫자가 정직하다고 생각해서 수학 연구를 좋아한다.",
              "김민준은 모든 사람의 꿈이 반드시 크고 거창해야 한다고 믿는다.",
              "김민준은 가족의 건강과 행복을 가장 소중하게 바란다."
            ],
            "correct": 2,
            "explanation": "김민준은 '꿈이 꼭 클 필요는 없다고 생각해요. 작고 평범한 꿈도 다 의미가 있기 때문이죠'라고 말했으므로 3번은 본문과 일치하지 않습니다."
          },
          {
            "id": "rq3",
            "question": "아딜라가 한국학을 전공하게 된 최초의 계기는 무엇입니까?",
            "options": [
              "고등학교 때 룸메이트가 한국 사람이어서 관심을 갖게 되었다.",
              "대학원 장학금을 받으려고 전공을 바꿨다.",
              "부모님이 한국어 선생님이 되라고 권유하셨다.",
              "한국 회사에 취업하기 위해 의무적으로 선택했다."
            ],
            "correct": 0,
            "explanation": "아딜라는 '고등학교 때 룸메이트가 한국 사람이었어요. 그래서 한국에 관심을 갖게 되었고...'라고 설명했습니다."
          }
        ]
      },
      "writing": {
        "title": "나의 꿈과 미래의 목표 (Ước mơ & Mục tiêu tương lai của tôi)",
        "topic": "Viết đoạn văn ngắn (200 - 300 chữ) giới thiệu về ước mơ của bạn, lý do chọn ước mơ đó, kế hoạch thực hiện và lời nguyện ước tương lai",
        "guide": [
          "Mở bài: Giới thiệu ước mơ của bạn là gì (누구에게나 삶을 이끌어 주는 소중한 꿈이 있다. 저의 꿈은...)",
          "Thân bài 1: Nêu lý do ấp ủ ước mơ này (sử dụng '-거든요' hoặc '왜냐하면...').",
          "Thân bài 2: Nêu những việc bạn đang chuẩn bị hoặc sẽ làm để đạt được ước mơ (sử dụng '-(으)려고' và '-다면').",
          "Kết bài: Lời khẳng định quyết tâm và mong ước tương lai (dùng '-았으면/었으면 좋겠다' và câu tục ngữ khích lệ)."
        ],
        "frame": "[Mở bài - Giới thiệu ước mơ]:\n사람들은 저마다 마음속에 이루고 싶은 목표를 품고 살아갑니다. 저의 오랜 꿈은 장래에 [ ____________ ](이)가 되는 것입니다.\n\n[Thân bài - Lý do & Nỗ lực]:\n제가 이 꿈을 갖게 된 계기는 [ ____________ ] 때문입니다. 이 꿈을 이루려고 저는 현재 [ ____________ ](으)려고 매일 부단히 노력하고 있습니다. 만약 제 바람대로 [ ____________ ](ㄴ/는)다면, 사회에 유익한 보탬이 되는 인재로 성장하고 싶습니다.\n\n[Kết bài - Nguyện ước & Quyết tâm]:\n'시작이 반이다'라는 말처럼, 비록 지금은 부족할지라도 포기하지 않고 최선을 다할 것입니다. 머지않은 미래에 제 노력이 값진 결실을 맺어서 [ ____________ ](았/었)으면 좋겠습니다.",
        "sample": "사람들은 저마다 가슴속에 자신을 움직이게 만드는 소중한 꿈을 품고 살아갑니다. 저의 꿈은 베트남과 한국을 잇는 가교가 되어 양국의 문화 교류와 경제 협력에 기여하는 글로벌 비즈니스 전문가가 되는 것입니다.\n\n제가 이러한 꿈을 가지게 된 이유는 한국 기업들과 일하면서 한국 사람들의 열정적인 업무 태도와 우수한 문화에 깊은 감명을 받았기 때문이거든요. 그래서 저는 이 꿈을 이루려고 매일 아침 일찍 일어나 한국어 신문을 읽고 고급 비즈니스 어휘와 TOPIK 시험을 빈틈없이 준비하고 있습니다.\n\n만약 제가 앞으로 한국 기업에서 역량을 발휘할 기회를 얻는다면, 양국 간의 신뢰를 다지고 서로 윈-윈(Win-Win)할 수 있는 훌륭한 프로젝트들을 성공적으로 이끌고 싶습니다. '뜻이 있는 곳에 길이 있다'는 속담이 있듯이, 어떠한 난관에 부딪히더라도 포기하지 않고 꿋꿋하게 전진할 것입니다. 제 땀방울과 노력이 머지않아 탐스러운 결실을 맺어 부모님께 자랑스러운 자식이 되었으면 좋겠습니다."
      }
    }
  }
}
};
