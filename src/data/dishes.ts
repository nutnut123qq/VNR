export type Dish = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  image?: string;
  origin?: string;
  story?: string;
  recipe?: {
    ingredients: string[];
    steps: string[];
  };
  tags?: string[];
};

export const dishes: Dish[] = [
  {
    id: "1",
    slug: "bo-bo",
    name: "Bo bo",
    shortDescription: "Món ăn đặc trưng thời bao cấp từ ngô.",
    image:
      "https://images.unsplash.com/photo-1574323347407-5b8fd2e2e8f0?w=800&q=80",
    origin: "Bo bo là cách gọi dân dã của ngô (bắp) trong bữa ăn thời bao cấp. Khi gạo khan hiếm, ngô được dùng thay thế hoặc độn vào cơm để no lòng.",
    story: "Thời tem phiếu, mỗi người chỉ được định lượng gạo rất ít. Bo bo — hạt ngô xay vỡ — trở thành \"cứu tinh\" của nhiều gia đình. Nấu bo bo thay cơm, hoặc trộn bo bo với gạo để có nồi cơm no hơn, là ký ức không thể quên của thế hệ sống qua thập niên 80.",
    recipe: {
      ingredients: [
        "Bo bo (ngô xay vỡ): 200g",
        "Nước: khoảng 400ml",
        "Muối: ít",
      ],
      steps: [
        "Vo bo bo nhẹ, bỏ bụi bẩn.",
        "Cho bo bo vào nồi, thêm nước ngập khoảng 1 đốt tay.",
        "Đun sôi rồi vặn nhỏ lửa, nấu khoảng 20–25 phút cho bo bo chín mềm.",
        "Nêm chút muối, đảo đều. Ăn nóng thay cơm.",
      ],
    },
    tags: ["phổ biến", "dễ"],
  },
  {
    id: "2",
    slug: "com-don-khoai",
    name: "Cơm độn khoai",
    shortDescription: "Cơm trộn khoai lang để no lòng thời tem phiếu.",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80",
    origin: "Cơm độn khoai là cơm nấu cùng khoai lang (hoặc khoai sọ) để tăng thể tích, no lâu hơn khi gạo không đủ.",
    story: "Định lượng gạo mỗi tháng không đủ cho cả gia đình. Các bà các mẹ mua thêm khoai lang, khoai sọ — rẻ và no — rồi nấu chung với gạo. Nồi cơm độn khoai vừa thơm gạo vừa ngọt khoai, là bữa cơm \"đủ no\" của nhiều thế hệ.",
    recipe: {
      ingredients: [
        "Gạo: 1 bát",
        "Khoai lang: 1–2 củ (cắt miếng vừa)",
        "Nước: lượng nấu cơm thông thường",
        "Muối: ít",
      ],
      steps: [
        "Vo gạo, cho vào nồi cơm điện hoặc nồi đất.",
        "Khoai lang gọt vỏ, cắt miếng vừa ăn, rửa sạch.",
        "Cho khoai vào cùng gạo, thêm nước (như nấu cơm, có thể ít hơn chút vì khoai ra nước).",
        "Nấu chín. Khi xong, đảo nhẹ cho cơm và khoai trộn đều. Ăn nóng.",
      ],
    },
    tags: ["phổ biến"],
  },
  {
    id: "3",
    slug: "chao-cam",
    name: "Cháo cám",
    shortDescription: "Cháo từ cám heo, ký ức một thời kham khổ.",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
    origin: "Cháo cám làm từ cám — phần bột còn sót sau khi xay xát gạo — vốn dùng cho heo, nhưng thời bao cấp nhiều nhà phải ăn để chống đói.",
    story: "Khi thiếu gạo đến mức không đủ nấu cơm, cháo cám là món \"cùng đường\". Cám xay nhỏ, nấu với nước thành cháo loãng, ăn no bụng dù không ngon. Câu chuyện cháo cám là minh chứng cho sự kham khổ và sức sống của người Việt trong giai đoạn khó khăn.",
    recipe: {
      ingredients: [
        "Cám (cám gạo/xay): 50–80g",
        "Nước: 400–500ml",
        "Muối, hành lá (nếu có)",
      ],
      steps: [
        "Cám hòa với chút nước lạnh cho tan, tránh vón cục.",
        "Đun nước sôi, từ từ đổ cám đã hòa vào, khuấy đều.",
        "Đun nhỏ lửa, khuấy thỉnh thoảng, nấu 10–15 phút cho cháo chín.",
        "Nêm muối. Rắc hành lá thái nhỏ nếu có. Ăn nóng.",
      ],
    },
    tags: ["ký ức"],
  },
  {
    id: "4",
    slug: "banh-bot-mi-hap",
    name: "Bánh bột mì hấp",
    shortDescription: "Bánh làm từ bột mì hấp, món quà vặt thời bao cấp.",
    image:
      "https://images.unsplash.com/photo-1509440157946-7cbf7229790f?w=800&q=80",
    origin: "Bột mì thời bao cấp được phân phối theo tem phiếu. Bánh bột mì hấp đơn giản — bột, đường, men — là món nhiều gia đình làm để có bữa phụ no và ngọt.",
    story: "Không có bánh ngọt bán sẵn như bây giờ. Bột mì hấp với chút đường, thơm mềm, là \"bánh\" mà trẻ con mong đợi. Món dễ làm, nguyên liệu ít, in đậm trong ký ức ẩm thực thời đó.",
    recipe: {
      ingredients: [
        "Bột mì: 200g",
        "Đường: 2–3 thìa",
        "Men nở: 1 thìa nhỏ",
        "Nước ấm: khoảng 100ml",
      ],
      steps: [
        "Hòa men với chút nước ấm, để 5 phút cho nở.",
        "Trộn bột mì, đường, men đã hòa, thêm nước từ từ nhào thành bột mịn, không dính tay.",
        "Ủ bột 30–60 phút cho nở.",
        "Chia bột thành viên nhỏ, đặt vào xửng hấp đã có giấy hoặc lá chuối. Hấp 15–20 phút. Ăn nóng.",
      ],
    },
    tags: ["dễ", "quà vặt"],
  },
];

export function getDishBySlug(slug: string): Dish | undefined {
  return dishes.find((d) => d.slug === slug);
}
