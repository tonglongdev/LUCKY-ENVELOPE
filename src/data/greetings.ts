export interface NewYearGreeting {
  id: number;
  category: string;
  text: string;
}

export const GREETINGS: NewYearGreeting[] = [
  // Traditional & meaningful
  {
    id: 1,
    category: 'Truyền thống & Ý nghĩa',
    text: 'Vạn sự như ý, tỷ sự như mơ, triệu điều bất ngờ!',
  },
  {
    id: 2,
    category: 'Truyền thống & Ý nghĩa',
    text: 'An khang thịnh vượng, phúc lộc thọ toàn, gia đình sum vầy!',
  },
  {
    id: 3,
    category: 'Truyền thống & Ý nghĩa',
    text: 'Xuân sang rộn ràng, chúc cả nhà bình an, hạnh phúc và tràn đầy tiếng cười!',
  },
  {
    id: 4,
    category: 'Truyền thống & Ý nghĩa',
    text: 'Năm mới kính chúc bách niên giai lão, con cháu thảo hiền, vạn điều tốt lành!',
  },
  {
    id: 5,
    category: 'Truyền thống & Ý nghĩa',
    text: 'Đầu xuân năm mới, chúc mọi nẻo đường bạn đi đều nở hoa và ngập tràn ánh nắng!',
  },
  {
    id: 6,
    category: 'Truyền thống & Ý nghĩa',
    text: 'Cung chúc tân xuân, vạn phúc lâm môn, năm mới bình yên trong từng khoảnh khắc!',
  },

  // Funny & humorous
  {
    id: 7,
    category: 'Vui nhộn & Hài hước',
    text: 'Năm mới không lo deadline, không sợ hết tiền, chỉ toàn niềm vui!',
  },
  {
    id: 8,
    category: 'Vui nhộn & Hài hước',
    text: 'Chúc bạn năm mới ăn hoài không mập, ngủ hoài không trễ làm, tiền tự chui vào ví!',
  },
  {
    id: 9,
    category: 'Vui nhộn & Hài hước',
    text: 'Năm mới bớt nghĩ linh tinh, bớt thức khuya, tăng cân đều ở ví tiền thôi nhé!',
  },
  {
    id: 10,
    category: 'Vui nhộn & Hài hước',
    text: 'Chúc bạn đi làm sếp quý, đồng nghiệp thương, lương thưởng tăng nhanh hơn giá trà sữa!',
  },
  {
    id: 11,
    category: 'Vui nhộn & Hài hước',
    text: 'Tết này chúc bạn: sáng cà phê thong thả, chiều đi dạo thảnh thơi, tối đếm tiền mỏi tay!',
  },
  {
    id: 12,
    category: 'Vui nhộn & Hài hước',
    text: 'Năm mới chúc bạn luôn trẻ trung, xinh đẹp và không bao giờ bị hỏi "bao giờ lấy chồng/vợ"!',
  },

  // Wealth & success
  {
    id: 13,
    category: 'Tài lộc & Phú quý',
    text: 'Năm mới phát tài, tiền vào như nước, tiền ra nhỏ giọt!',
  },
  {
    id: 14,
    category: 'Tài lộc & Phú quý',
    text: 'Chúc bạn năm mới giàu sang phú quý, ví lúc nào cũng căng!',
  },
  {
    id: 15,
    category: 'Tài lộc & Phú quý',
    text: 'Khai xuân đại cát, buôn may bán đắt, tài lộc gõ cửa quanh năm!',
  },
  {
    id: 16,
    category: 'Tài lộc & Phú quý',
    text: 'Chúc bạn năm mới làm một hưởng mười, đầu tư đâu thắng đó, lộc lá đầy nhà!',
  },
  {
    id: 17,
    category: 'Tài lộc & Phú quý',
    text: 'Tài khoản ting ting mỗi ngày, vận may liên tiếp, phú quý song hành!',
  },
  {
    id: 18,
    category: 'Tài lộc & Phú quý',
    text: 'Năm mới rủng rỉnh bạc vàng, làm ăn tấn tới, công thành danh toại!',
  },

  // Love & relationships
  {
    id: 19,
    category: 'Tình duyên & Gắn kết',
    text: 'Sức khỏe dồi dào, tình duyên phơi phới, sự nghiệp thăng hoa!',
  },
  {
    id: 20,
    category: 'Tình duyên & Gắn kết',
    text: 'Chúc ai đang cô đơn sớm tìm thấy chân ái, ai đang yêu thì ngọt ngào bền lâu!',
  },
  {
    id: 21,
    category: 'Tình duyên & Gắn kết',
    text: 'Năm mới đào hoa nở rộ, gặp đúng người, thương đúng lúc, hạnh phúc trọn vẹn!',
  },
  {
    id: 22,
    category: 'Tình duyên & Gắn kết',
    text: 'Chúc gia đình luôn ấm êm, bạn bè gắn bó, đi đâu cũng gặp quý nhân!',
  },
  {
    id: 23,
    category: 'Tình duyên & Gắn kết',
    text: 'Tình cảm thăng hoa, hiểu nhau nhiều hơn, cùng nhau đi qua thật nhiều mùa xuân đẹp!',
  },
  {
    id: 24,
    category: 'Tình duyên & Gắn kết',
    text: 'Năm mới tim luôn rộn ràng yêu thương, mỗi ngày đều có người đợi bạn về!',
  },

  // Health & happiness
  {
    id: 25,
    category: 'Sức khỏe & Hạnh phúc',
    text: 'Chúc bạn một năm luôn khỏe mạnh, tinh thần phơi phới và ngủ ngon mỗi đêm!',
  },
  {
    id: 26,
    category: 'Sức khỏe & Hạnh phúc',
    text: 'Bình an là lộc lớn nhất — chúc bạn cả năm nhẹ nhàng, vui vẻ và chẳng lo âu!',
  },
  {
    id: 27,
    category: 'Sức khỏe & Hạnh phúc',
    text: 'Chúc bạn năng lượng tràn đầy, bước chân vững vàng, nụ cười luôn nở trên môi!',
  },
  {
    id: 28,
    category: 'Sức khỏe & Hạnh phúc',
    text: 'Năm mới sống chậm lại một chút để tận hưởng thật nhiều niềm vui giản dị!',
  },
  {
    id: 29,
    category: 'Sức khỏe & Hạnh phúc',
    text: 'Chúc bạn thân tâm an lạc, ngày nào cũng là một ngày đáng nhớ và rạng rỡ!',
  },
  {
    id: 30,
    category: 'Sức khỏe & Hạnh phúc',
    text: 'Sức khỏe vô biên, niềm vui bất tận, mọi muộn phiền năm cũ đều tan biến!',
  },

  // Career & personal growth
  {
    id: 31,
    category: 'Sự nghiệp & Phát triển',
    text: 'Chúc bạn một năm rực rỡ, mọi dự định đều thành công!',
  },
  {
    id: 32,
    category: 'Sự nghiệp & Phát triển',
    text: 'Sự nghiệp thăng tiến vượt bậc, ý tưởng bay cao, dự án nào cũng về đích rực rỡ!',
  },
  {
    id: 33,
    category: 'Sự nghiệp & Phát triển',
    text: 'Năm mới tự tin bứt phá giới hạn, học thêm kỹ năng mới và gặt hái thành tựu lớn!',
  },
  {
    id: 34,
    category: 'Sự nghiệp & Phát triển',
    text: 'Chúc bạn luôn giữ vững đam mê, gặp nhiều cơ hội vàng và tỏa sáng theo cách riêng!',
  },
  {
    id: 35,
    category: 'Sự nghiệp & Phát triển',
    text: 'Công việc hanh thông, thăng chức tăng lương, mỗi bước đi đều vững chắc!',
  },
  {
    id: 36,
    category: 'Sự nghiệp & Phát triển',
    text: 'Năm mới dám nghĩ dám làm, kiên trì bền bỉ và sớm chạm tay vào ước mơ!',
  },
];

export function pickRandomGreeting(previousGreetingId: number | null): NewYearGreeting {
  if (GREETINGS.length === 1) {
    return GREETINGS[0];
  }

  let candidate: NewYearGreeting;
  do {
    const index = Math.floor(Math.random() * GREETINGS.length);
    candidate = GREETINGS[index];
  } while (candidate.id === previousGreetingId);

  return candidate;
}
