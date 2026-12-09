export const site = {
  name: "Daily Shadowing Club",
  handle: "@dailyshadowingclub",
  tagline: "Listen • Repeat • Improve",
  description:
    "Luyện nghe và nói tiếng Anh mỗi ngày bằng phương pháp Shadowing qua những đoạn hội thoại đời thường, trình độ A2 – B2. Miễn phí trên YouTube & Facebook.",
  youtube: {
    url: "https://www.youtube.com/@dailyshadowingclub",
    subscribeUrl: "https://www.youtube.com/@dailyshadowingclub?sub_confirmation=1",
    channelId: "UCRsCBkNqnMcurhQ8w7Ldn4g",
  },
  facebook: {
    url: "https://www.facebook.com/dailyshadowingclub",
  },
  // Số liệu làm tròn xuống — cập nhật thủ công khi kênh phát triển.
  stats: {
    videos: "45+",
    facebookFollowers: "550+",
    levels: "A2 – B2",
  },
} as const;

export type Level = "A2" | "B1" | "B2";

export const levels: { id: Level; name: string; summary: string }[] = [
  {
    id: "A2",
    name: "Sơ cấp",
    summary:
      "Câu ngắn, tình huống quen thuộc: đi khám, mua sắm, quên ví. Phù hợp nếu bạn mới lấy lại gốc.",
  },
  {
    id: "B1",
    name: "Trung cấp",
    summary:
      "Hội thoại dài hơn, nhiều cảm xúc hơn: góp ý hàng xóm, xin lỗi, thương lượng nhẹ nhàng.",
  },
  {
    id: "B2",
    name: "Trung cao cấp",
    summary:
      "Ngữ cảnh công việc, cụm từ thành ngữ tự nhiên: deadline, đàm phán, đưa ra quyết định.",
  },
];
