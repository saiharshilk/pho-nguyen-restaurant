export const info = {
  name: "Phở Nguyễn Restaurant",
  address: "275 W Calaveras Blvd, Milpitas, CA 95035",
  center: "Calaveras Plaza Shopping Center",
  tel: "tel:+14089455909",
  phone: "(408) 945-5909",
  rating: 4.3,
  count: 308,
  price: "$10–30",
  open: 10,
  close: 20,
  closed: 2,
  zone: "America/Los_Angeles",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=275+W+Calaveras+Blvd+Milpitas+CA+95035",
  map: "https://www.google.com/maps/search/?api=1&query=Pho+Nguyen+Restaurant+275+W+Calaveras+Blvd+Milpitas+CA",
};
export const menu = [
  [
    "Phở Đặc Biệt",
    "House special combination beef soup",
    "Phở bò tái, nạm, gân, sách",
    "Phở",
  ],
  ["Gỏi Cuốn", "Fresh shrimp spring rolls", "Gỏi cuốn tôm", "Khai vị"],
  [
    "Hủ Tiếu Mỹ Tho",
    "Seafood & pork noodles",
    "Hủ tiếu hải sản và thịt heo",
    "Hủ tiếu",
  ],
  [
    "Bún Thịt Nướng",
    "Grilled pork vermicelli with salad",
    "Bún thịt nướng và rau sống",
    "Bún",
  ],
];
export const faq = [
  ["Visiting the restaurant", "Ghé quán"],
  [
    "Where is Phở Nguyễn located?",
    "Quán ở đâu?",
    info.address + " · " + info.center,
    info.address + " · " + info.center,
  ],
  ["What are your opening hours?", "Giờ mở cửa?", "hours", "hours"],
  [
    "Do you accept reservations?",
    "Có nhận đặt bàn không?",
    "Call to confirm seating and reservations.",
    "Vui lòng gọi để hỏi về đặt bàn.",
  ],
  ["How do I get directions?", "Đường đến quán?", "map", "map"],
  ["Menu and ingredients", "Thực đơn và nguyên liệu"],
  [
    "What is the average price per person?",
    "Chi phí mỗi người?",
    info.price + " per person, reported by guests.",
    info.price + " mỗi người, theo thực khách.",
  ],
  [
    "What are your popular dishes?",
    "Món nào được yêu thích?",
    ...Array(2).fill(
      menu
        .slice(0, 3)
        .map((m) => m[0])
        .join(" · "),
    ),
  ],
  [
    "Do you offer vegetarian options?",
    "Có món chay không?",
    "Call to check vegetarian options and broth ingredients.",
    "Gọi để hỏi về món chay và thành phần nước dùng.",
  ],
  [
    "Can you accommodate food allergies?",
    "Nếu tôi bị dị ứng thực phẩm?",
    "Discuss ingredients, allergies and cross-contact with staff before ordering.",
    "Hãy hỏi nhân viên về nguyên liệu, dị ứng và nguy cơ tiếp xúc chéo trước khi gọi món.",
  ],
  ["Takeout and delivery", "Mang về và giao hàng"],
  [
    "Do you offer takeout?",
    "Có bán mang về không?",
    "Yes, call to order takeout.",
    "Có, vui lòng gọi đặt món.",
  ],
  [
    "Do you offer delivery?",
    "Có giao hàng không?",
    "Delivery is listed. Call to confirm options and coverage.",
    "Vui lòng gọi để xác nhận dịch vụ và khu vực giao hàng.",
  ],
  [
    "Can I place a large order?",
    "Có nhận đơn lớn không?",
    "Call to discuss availability and preparation time.",
    "Gọi để hỏi về số lượng và thời gian chuẩn bị.",
  ],
  ["Payments and accessibility", "Thanh toán và lối vào"],
  [
    "What payment methods are accepted?",
    "Có thể thanh toán bằng cách nào?",
    "Call to confirm current payment options.",
    "Gọi để xác nhận cách thanh toán.",
  ],
  [
    "Is the restaurant wheelchair accessible?",
    "Xe lăn có vào được không?",
    "Please call to check accessibility before visiting.",
    "Vui lòng gọi trước để hỏi về lối vào cho xe lăn.",
  ],
  ["Contact information", "Liên hệ"],
  [
    "How can I contact the restaurant?",
    "Liên hệ bằng cách nào?",
    "phone",
    "phone",
  ],
];
