// Dữ liệu Từ vựng Tiếng Hàn theo Chuyên đề (Thematic Vocabulary)
// Kiến trúc mở rộng: chỉ cần thêm object chủ đề mới vào mảng window.THEMATIC_VOCAB_TOPICS

window.THEMATIC_VOCAB_TOPICS = [
  {
    id: "animals",
    code: "01",
    icon: "🐾",
    titleKo: "동물",
    titleVi: "Động vật",
    accentColor: "#0284c7",
    bgGradient: "linear-gradient(135deg, #e0f2fe 0%, #dbeafe 55%, #ecfeff 100%)",
    borderColor: "#7dd3fc",
    description: "20 loài động vật phổ biến và thiết thực nhất trong giao tiếp hằng ngày, ẩm thực, thành ngữ và đề thi TOPIK (không bao gồm chó, mèo).",
    groups: [
      { id: "all", label: "Tất cả (20)" },
      { id: "farm", label: "🏡 Nông trại & Gia súc (6)" },
      { id: "wild", label: "🌿 Động vật hoang dã (9)" },
      { id: "water_air", label: "🌊 Chim, Thủy sinh & Loài nhỏ (5)" }
    ],
    words: [
      // --- NHÓM 1: NÔNG TRẠI & GIA SÚC (6) ---
      {
        ko: "소",
        pron: "[소]",
        vi: "con bò",
        en: "cow, cattle",
        emoji: "🐄",
        group: "farm",
        groupLabel: "Nông trại",
        note: "Thịt bò là 소고기 (hoặc 쇠고기). Thành ngữ: 소 잃고 외양간 고친다 (Mất bò mới lo làm chuồng).",
        examples: [
          { ko: "시골 목장에 가면 풀이 많은 들판에서 소를 볼 수 있어요.", vi: "Nếu đến nông trại ở quê, bạn có thể nhìn thấy những con bò trên cánh đồng nhiều cỏ." },
          { ko: "한국에서는 생일이나 특별한 날에 소고기 미역국을 자주 먹어요.", vi: "Ở Hàn Quốc, vào ngày sinh nhật hay dịp đặc biệt người ta thường ăn canh rong biển thịt bò." }
        ]
      },
      {
        ko: "돼지",
        pron: "[돼지]",
        vi: "con lợn, con heo",
        en: "pig",
        emoji: "🐖",
        group: "farm",
        groupLabel: "Nông trại",
        note: "Trong văn hóa Hàn Quốc, mơ thấy heo (돼지 꿈) là điềm báo tài lộc, may mắn. 돼지고기 = thịt heo.",
        examples: [
          { ko: "어젯밤에 돼지 꿈을 꿔서 오늘 복권을 한 장 샀어요.", vi: "Đêm qua tôi mơ thấy con heo nên hôm nay đã mua một tờ vé số." },
          { ko: "한국 사람들이 가장 즐겨 먹는 고기 중 하나가 돼지고기예요.", vi: "Một trong những loại thịt người Hàn thích ăn nhất là thịt heo." }
        ]
      },
      {
        ko: "닭",
        pron: "[닥] · 닭이 [달기]",
        vi: "con gà",
        en: "chicken",
        emoji: "🐓",
        group: "farm",
        groupLabel: "Nông trại",
        note: "Chú ý phát âm phụ âm kép ㄺ: đứng một mình đọc [닥], khi theo sau là nguyên âm (닭이/닭을) đọc nối [달기/달글].",
        examples: [
          { ko: "옛날에는 아침마다 닭이 우는 소리를 듣고 일어났어요.", vi: "Ngày xưa, mỗi sáng mọi người thức dậy khi nghe tiếng gà gáy." },
          { ko: "여름에 더울 때는 몸보신을 하려고 닭으로 삼계탕을 끓여 먹어요.", vi: "Mùa hè trời nóng, người ta nấu canh gà hầm sâm để bồi bổ cơ thể." }
        ]
      },
      {
        ko: "오리",
        pron: "[오리]",
        vi: "con vịt",
        en: "duck",
        emoji: "🦆",
        group: "farm",
        groupLabel: "Nông trại",
        note: "Từ tượng thanh tiếng vịt kêu: 꽥꽥. '오리발을 내밀다' (chìa chân vịt ra) nghĩa bóng là 'chối bay chối biến'.",
        examples: [
          { ko: "공원 호수 위에서 오리 가족이 나란히 헤엄치고 있어요.", vi: "Trên hồ nước trong công viên, gia đình nhà vịt đang bơi nối đuôi nhau." },
          { ko: "주말에 가족들과 함께 훈제 오리 요리를 먹으러 갔어요.", vi: "Cuối tuần tôi đã đi ăn món vịt hun khói cùng gia đình." }
        ]
      },
      {
        ko: "말",
        pron: "[말]",
        vi: "con ngựa",
        en: "horse",
        emoji: "🐎",
        group: "farm",
        groupLabel: "Nông trại",
        note: "Đồng âm với 말 (lời nói, ngôn ngữ). Đảo Jeju rất nổi tiếng với loài ngựa lùn (제주 조랑말) và trải nghiệm cưỡi ngựa (말을 타다).",
        examples: [
          { ko: "제주도 여행을 갔을 때 처음으로 말을 타 봤는데 정말 재미있었어요.", vi: "Khi đi du lịch đảo Jeju, lần đầu tiên tôi được thử cưỡi ngựa và thấy rất thú vị." },
          { ko: "초원 위를 빠르게 달리는 말의 모습이 아주 멋있었어요.", vi: "Hình ảnh chú ngựa phi nhanh trên thảo nguyên trông thật oai phong." }
        ]
      },
      {
        ko: "양",
        pron: "[양]",
        vi: "con cừu",
        en: "sheep",
        emoji: "🐑",
        group: "farm",
        groupLabel: "Nông trại",
        note: "Hán-Hàn: 羊 (Dương). 양털 = lông cừu, 양고기 = thịt cừu, 양떼목장 = nông trại cừu (rất nổi tiếng ở Daegwallyeong).",
        examples: [
          { ko: "대관령 양떼목장에 가서 하얀 양들에게 직접 건초를 주었어요.", vi: "Tôi đã đến nông trại cừu Daegwallyeong và trực tiếp cho những chú cừu trắng ăn cỏ khô." },
          { ko: "잠이 안 올 때 양을 한 마리씩 세어 보면 잠이 잘 온대요.", vi: "Nghe nói khi không ngủ được, nếu đếm từng con cừu một thì sẽ dễ ngủ hơn." }
        ]
      },

      // --- NHÓM 2: ĐỘNG VẬT HOANG DÃ (9) ---
      {
        ko: "호랑이",
        pron: "[호랑이]",
        vi: "con hổ, con cọp",
        en: "tiger",
        emoji: "🐅",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Biểu tượng văn hóa Hàn Quốc. Thành ngữ cực hay thi TOPIK: 호랑이도 제 말 하면 온다 (Nhắc đến hổ là hổ tới / Nhắc Tào Tháo, Tào Tháo đến).",
        examples: [
          { ko: "한국 전래 동화에는 무섭지만 어리석은 호랑이가 자주 등장해요.", vi: "Trong truyện cổ tích Hàn Quốc thường xuất hiện những con hổ tuy đáng sợ nhưng lại ngốc nghếch." },
          { ko: "호랑이도 제 말 하면 온다더니, 방금 네 이야기하고 있었는데 딱 왔네!", vi: "Đúng là vừa nhắc Tào Tháo thì Tào Tháo đến, nãy giờ bọn mình vừa nói về cậu xong thì cậu tới ngay!" }
        ]
      },
      {
        ko: "사자",
        pron: "[사자]",
        vi: "con sư tử",
        en: "lion",
        emoji: "🦁",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Hán-Hàn: 獅子 (Sư Tử). Được mệnh danh là 동물의 왕 (Vua của các loài động vật).",
        examples: [
          { ko: "사파리 버스를 타고 가까이에서 사자가 낮잠 자는 모습을 보았어요.", vi: "Tôi đi xe buýt safari và nhìn thấy ở cự ly gần cảnh con sư tử đang ngủ trưa." },
          { ko: "사자는 주로 무리를 지어 생활하며 초원에서 사냥을 합니다.", vi: "Sư tử chủ yếu sống theo bầy đàn và đi săn trên thảo nguyên." }
        ]
      },
      {
        ko: "곰",
        pron: "[곰]",
        vi: "con gấu",
        en: "bear",
        emoji: "🐻",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Xuất hiện trong Thần thoại lập quốc Dangun (단군신화). Nghĩa bóng: chỉ người hiền lành nhưng hơi chậm chạp, vụng về (곰 같다).",
        examples: [
          { ko: "단군신화에서 곰은 동굴 속에서 쑥과 마늘만 먹고 사람이 되었대요.", vi: "Trong thần thoại Dangun, nghe nói con gấu chỉ ăn ngải cứu và tỏi trong hang rồi hóa thành người." },
          { ko: "겨울이 되면 곰은 추위를 피해 굴 속에서 긴 겨울잠을 잡니다.", vi: "Khi mùa đông đến, loài gấu tránh rét và ngủ đông dài ngày trong hang." }
        ]
      },
      {
        ko: "코끼리",
        pron: "[코끼리]",
        vi: "con voi",
        en: "elephant",
        emoji: "🐘",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Mẹo nhớ siêu dễ: 코 (cái mũi) + 길다 (dài) → loài vật có chiếc mũi dài!",
        examples: [
          { ko: "코끼리는 긴 코를 손처럼 사용해서 먹이를 집어 먹어요.", vi: "Con voi dùng chiếc vòi (mũi) dài như bàn tay để gắp thức ăn." },
          { ko: "동물원에서 아기 코끼리가 코로 물을 뿌리며 노는 모습이 귀여웠어요.", vi: "Ở sở thú, cảnh chú voi con dùng vòi phun nước chơi đùa trông thật đáng yêu." }
        ]
      },
      {
        ko: "원숭이",
        pron: "[원숭이]",
        vi: "con khỉ",
        en: "monkey",
        emoji: "🐒",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Thành ngữ TOPIK cực nổi tiếng: 원숭이도 나무에서 떨어질 때가 있다 (Khỉ cũng có lúc ngã từ trên cây xuống = Người giỏi cũng có lúc sai sót).",
        examples: [
          { ko: "원숭이는 지능이 높아서 사람의 행동을 아주 잘 따라 해요.", vi: "Khỉ có trí thông minh cao nên bắt chước hành động của con người rất giỏi." },
          { ko: "실수했다고 너무 실망하지 마. 원숭이도 나무에서 떨어질 때가 있잖아.", vi: "Đừng quá thất vọng vì mắc lỗi. Đến khỉ cũng có lúc ngã cây mà." }
        ]
      },
      {
        ko: "토끼",
        pron: "[토끼]",
        vi: "con thỏ",
        en: "rabbit",
        emoji: "🐇",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Truyện ngụ ngôn quen thuộc: 토끼와 거북이 (Thỏ và Rùa). Thành ngữ: 두 마리 토끼를 잡다 (Bắt 2 con thỏ cùng lúc = Một mũi tên trúng hai đích).",
        examples: [
          { ko: "토끼는 귀가 길고 당근이나 신선한 채소를 아주 좋아해요.", vi: "Thỏ có đôi tai dài và rất thích cà rốt hoặc rau củ tươi." },
          { ko: "이번 프로젝트로 공부와 취업이라는 두 마리 토끼를 다 잡고 싶어요.", vi: "Qua dự án lần này tôi muốn đạt được cả hai mục tiêu là học tập và tìm việc." }
        ]
      },
      {
        ko: "여우",
        pron: "[여우]",
        vi: "con cáo",
        en: "fox",
        emoji: "🦊",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Nghĩa bóng hay gặp trong phim Hàn: 여우 같다 (tinh ranh, khéo léo kiểu cáo). 여우비 = mưa bóng mây (mưa khi trời vẫn nắng).",
        examples: [
          { ko: "여우는 눈치가 빠르고 영리한 동물로 잘 알려져 있어요.", vi: "Cáo được biết đến rộng rãi là loài động vật nhanh nhạy và tinh ranh." },
          { ko: "맑은 하늘에서 갑자기 비가 내리는 것을 한국어로 '여우비'라고 해요.", vi: "Hiện tượng trời quang đãng mà bỗng đổ mưa trong tiếng Hàn gọi là 'mưa cáo' (mưa bóng mây)." }
        ]
      },
      {
        ko: "사슴",
        pron: "[사슴]",
        vi: "con hươu, con nai",
        en: "deer",
        emoji: "🦌",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "꽃사슴 = hươu sao. '사슴 같은 눈망울' (đôi mắt tròn xoe hiền lành như mắt nai) là cách khen rất phổ biến ở Hàn.",
        examples: [
          { ko: "서울숲 공원에 가면 울타리 안에서 평화롭게 풀을 뜯는 사슴을 볼 수 있어요.", vi: "Nếu đến công viên Seoul Forest, bạn có thể thấy những chú hươu đang thong thả gặm cỏ trong hàng rào." },
          { ko: "그 배우는 크고 맑은 사슴 같은 눈을 가지고 있어요.", vi: "Diễn viên đó sở hữu đôi mắt to tròn trong sáng như mắt nai." }
        ]
      },
      {
        ko: "기린",
        pron: "[기린]",
        vi: "con hươu cao cổ",
        en: "giraffe",
        emoji: "🦒",
        group: "wild",
        groupLabel: "Hoang dã",
        note: "Hán-Hàn: 麒麟 (Kỳ Lân). Là loài động vật cao nhất trên cạn (목이 가장 긴 동물).",
        examples: [
          { ko: "기린은 목이 아주 길어서 높은 나무 꼭대기의 나뭇잎도 쉽게 먹어요.", vi: "Hươu cao cổ có chiếc cổ rất dài nên dễ dàng ăn được cả lá trên ngọn cây cao." },
          { ko: "아이가 동물원에서 제일 보고 싶어 했던 동물은 바로 기린이었어요.", vi: "Loài vật mà em bé muốn xem nhất ở sở thú chính là hươu cao cổ." }
        ]
      },

      // --- NHÓM 3: CHIM, THỦY SINH & LOÀI NHỎ (5) ---
      {
        ko: "물고기",
        pron: "[물꼬기]",
        vi: "con cá (cá sống)",
        en: "fish",
        emoji: "🐟",
        group: "water_air",
        groupLabel: "Thủy sinh & Chim",
        note: "Phân biệt cực quan trọng: 물고기 = con cá đang sống/bơi dưới nước; 생선 = cá đã chế biến làm thực phẩm/món ăn! Phát âm căng hóa [물꼬기].",
        examples: [
          { ko: "계곡 물이 너무 맑아서 물속에 헤엄치는 작은 물고기들이 다 보여요.", vi: "Nước suối trong đến mức nhìn thấy hết những chú cá nhỏ đang bơi dưới nước." },
          { ko: "주말마다 아이와 함께 집 어항에 있는 물고기에게 먹이를 줘요.", vi: "Mỗi cuối tuần tôi cùng con cho cá trong bể cá ở nhà ăn." }
        ]
      },
      {
        ko: "거북이",
        pron: "[거부기]",
        vi: "con rùa",
        en: "turtle, tortoise",
        emoji: "🐢",
        group: "water_air",
        groupLabel: "Thủy sinh & Chim",
        note: "Biểu tượng của sự trường thọ (장수). 거북목 (cổ rùa) là từ rất hay gặp chỉ tật cổ chúi về trước do dùng máy tính/điện thoại nhiều!",
        examples: [
          { ko: "거북이는 걸음이 느리지만 수명이 아주 긴 동물로 유명해요.", vi: "Rùa tuy đi chậm nhưng nổi tiếng là loài động vật có tuổi thọ rất cao." },
          { ko: "스마트폰을 너무 오래 고개 숙여 보면 거북목이 생길 수 있어요.", vi: "Nếu cúi đầu nhìn điện thoại quá lâu có thể bị tật cổ rùa." }
        ]
      },
      {
        ko: "새",
        pron: "[새]",
        vi: "con chim",
        en: "bird",
        emoji: "🐦",
        group: "water_air",
        groupLabel: "Thủy sinh & Chim",
        note: "철새 = chim di cư, 새장 = lồng chim. Tục ngữ: 낮말은 새가 듣고 밤말은 쥐가 듣는다 (Lời ban ngày chim nghe, lời ban đêm chuột nghe = Tai vách mạch rừng).",
        examples: [
          { ko: "아침에 창문을 열었더니 나무 위에서 새들이 지저귀는 소리가 들렸어요.", vi: "Buổi sáng mở cửa sổ ra, tôi nghe thấy tiếng chim hót líu lo trên cây." },
          { ko: "가을이 되면 따뜻한 남쪽 나라로 날아가는 철새들을 볼 수 있어요.", vi: "Khi mùa thu đến, có thể nhìn thấy những đàn chim di cư bay về phương Nam ấm áp." }
        ]
      },
      {
        ko: "쥐",
        pron: "[쥐]",
        vi: "con chuột",
        en: "mouse, rat",
        emoji: "🐁",
        group: "water_air",
        groupLabel: "Thủy sinh & Chim",
        note: "Thành ngữ/cụm từ hay gặp: 쥐도 새도 모르게 (âm thầm không ai hay biết); 다리에 쥐가 나다 (bị chuột rút ở chân!).",
        examples: [
          { ko: "오랜만에 수영을 했더니 갑자기 다리에 쥐가 나서 깜짝 놀랐어요.", vi: "Lâu rồi mới đi bơi lại nên tôi bị chuột rút ở chân bất ngờ làm giật cả mình." },
          { ko: "아무도 모르게 쥐도 새도 모르게 일을 조용히 처리했어요.", vi: "Tôi đã âm thầm xử lý công việc một cách lặng lẽ không ai hay biết." }
        ]
      },
      {
        ko: "개구리",
        pron: "[개구리]",
        vi: "con ếch",
        en: "frog",
        emoji: "🐸",
        group: "water_air",
        groupLabel: "Thủy sinh & Chim",
        note: "Thành ngữ TOPIK kinh điển: 우물 안 개구리 (Ếch ngồi đáy giếng = người có tầm nhìn hạn hẹp). Tiếng ếch kêu: 개굴개굴.",
        examples: [
          { ko: "비 오는 여름밤에는 논에서 개구리 우는 소리가 크게 들려요.", vi: "Vào những đêm hè mưa, tiếng ếch kêu ngoài ruộng vang lên rất to." },
          { ko: "세상은 넓으니까 우물 안 개구리가 되지 말고 다양한 경험을 해 보세요.", vi: "Thế giới rất rộng lớn nên đừng trở thành ếch ngồi đáy giếng mà hãy thử trải nghiệm đa dạng nhé." }
        ]
      }
    ]
  }
];
