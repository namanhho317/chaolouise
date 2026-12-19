const PHRASES = [
  {
    "id": "quick-not-vietnamese",
    "category": "quick",
    "en": "I'm not Vietnamese.",
    "vi": "Tôi không phải là người Việt Nam.",
    "audio": "assets/audio/quick-not-vietnamese.m4a"
  },
  {
    "id": "quick-english",
    "category": "quick",
    "en": "Do you speak English?",
    "vi": "Bạn có nói được tiếng Anh không?",
    "audio": "assets/audio/quick-english.m4a"
  },
  {
    "id": "quick-help",
    "category": "quick",
    "en": "Could you help me, please?",
    "vi": "Bạn có thể giúp tôi được không?",
    "audio": "assets/audio/quick-help.m4a"
  },
  {
    "id": "dining-menu",
    "category": "dining",
    "en": "Can I see the menu, please?",
    "vi": "Cho tôi xem thực đơn với.",
    "audio": "assets/audio/dining-menu.m4a"
  },
  {
    "id": "dining-this-one",
    "category": "dining",
    "en": "I'll have this one.",
    "vi": "Cho tôi món này nhé.",
    "audio": "assets/audio/dining-this-one.m4a"
  },
  {
    "id": "dining-not-spicy",
    "category": "dining",
    "en": "Not too spicy, please.",
    "vi": "Làm ít cay giúp tôi nhé.",
    "audio": "assets/audio/dining-not-spicy.m4a"
  },
  {
    "id": "dining-bill",
    "category": "dining",
    "en": "Can I have the bill, please?",
    "vi": "Tính tiền giúp tôi nhé.",
    "audio": "assets/audio/dining-bill.m4a"
  },
  {
    "id": "dining-no-coriander",
    "category": "dining",
    "en": "No coriander, please.",
    "vi": "Đừng bỏ ngò rí nhé.",
    "audio": "assets/audio/dining-no-coriander.m4a"
  },
  {
    "id": "dining-less-sugar",
    "category": "dining",
    "en": "Less sugar, please.",
    "vi": "Cho tôi ít đường thôi nhé.",
    "audio": "assets/audio/dining-less-sugar.m4a"
  },
  {
    "id": "dining-no-ice",
    "category": "dining",
    "en": "No ice, please.",
    "vi": "Cho tôi đồ uống không đá nhé.",
    "audio": "assets/audio/dining-no-ice.m4a"
  },
  {
    "id": "dining-water",
    "category": "dining",
    "en": "Can I have some more water?",
    "vi": "Cho tôi thêm nước với.",
    "audio": "assets/audio/dining-water.m4a"
  },
  {
    "id": "dining-takeaway",
    "category": "dining",
    "en": "Can you pack this for takeaway?",
    "vi": "Gói món này mang về giúp tôi nhé.",
    "audio": "assets/audio/dining-takeaway.m4a"
  },
  {
    "id": "dining-delicious",
    "category": "dining",
    "en": "That was delicious!",
    "vi": "Ngon quá!",
    "audio": "assets/audio/dining-delicious.m4a"
  },
  {
    "id": "dining-missing",
    "category": "dining",
    "en": "Something is missing from my order.",
    "vi": "Tôi vẫn còn thiếu món.",
    "audio": "assets/audio/dining-missing.m4a"
  },
  {
    "id": "transport-wait",
    "category": "transport",
    "en": "Please wait here.",
    "vi": "Chờ tôi ở đây nhé.",
    "audio": "assets/audio/transport-wait.m4a"
  },
  {
    "id": "transport-coming",
    "category": "transport",
    "en": "I’m coming down now.",
    "vi": "Tôi đang xuống đây.",
    "audio": "assets/audio/transport-coming.m4a"
  },
  {
    "id": "transport-slower",
    "category": "transport",
    "en": "Please drive a little slower.",
    "vi": "Chạy chậm lại một chút nhé.",
    "audio": "assets/audio/transport-slower.m4a"
  },
  {
    "id": "transport-stop",
    "category": "transport",
    "en": "Please stop here.",
    "vi": "Dừng ở đây giúp tôi nhé.",
    "audio": "assets/audio/transport-stop.m4a"
  },
  {
    "id": "transport-address",
    "category": "transport",
    "en": "Can you take me to this address?",
    "vi": "Chở tôi đến địa chỉ này nhé.",
    "audio": "assets/audio/transport-address.m4a"
  },
  {
    "id": "transport-map",
    "category": "transport",
    "en": "Please follow the map.",
    "vi": "Đi theo bản đồ giúp tôi nhé.",
    "audio": "assets/audio/transport-map.mp3"
  },
  {
    "id": "transport-other-side",
    "category": "transport",
    "en": "I’m on the other side of the road.",
    "vi": "Tôi đang ở bên kia đường.",
    "audio": "assets/audio/transport-other-side.mp3"
  },
  {
    "id": "transport-ac",
    "category": "transport",
    "en": "Can you turn on the air conditioning?",
    "vi": "Bật máy lạnh giúp tôi nhé.",
    "audio": "assets/audio/transport-ac.m4a"
  },
  {
    "id": "transport-wrong-way",
    "category": "transport",
    "en": "I think we’re going the wrong way.",
    "vi": "Hình như mình đang đi sai đường rồi.",
    "audio": "assets/audio/transport-wrong-way.m4a"
  },
  {
    "id": "transport-cash",
    "category": "transport",
    "en": "I’ll pay in cash.",
    "vi": "Tôi trả bằng tiền mặt nhé.",
    "audio": "assets/audio/transport-cash.m4a"
  },
  {
    "id": "outdoors-price",
    "category": "outdoors",
    "en": "How much is this?",
    "vi": "Cái này bao nhiêu tiền vậy?",
    "audio": "assets/audio/outdoors-price.m4a"
  },
  {
    "id": "outdoors-card",
    "category": "outdoors",
    "en": "Can I pay by card?",
    "vi": "Tôi thanh toán bằng thẻ được không?",
    "audio": "assets/audio/outdoors-card.mp3"
  },
  {
    "id": "outdoors-toilet",
    "category": "outdoors",
    "en": "Where is the toilet?",
    "vi": "Nhà vệ sinh ở đâu vậy?",
    "audio": "assets/audio/outdoors-toilet.m4a"
  },
  {
    "id": "outdoors-looking",
    "category": "outdoors",
    "en": "I’m just looking, thank you.",
    "vi": "Tôi chỉ xem thôi, cảm ơn.",
    "audio": "assets/audio/outdoors-looking.m4a"
  },
  {
    "id": "outdoors-size",
    "category": "outdoors",
    "en": "Do you have another size?",
    "vi": "Có kích cỡ khác không?",
    "audio": "assets/audio/outdoors-size.mp3"
  },
  {
    "id": "outdoors-try",
    "category": "outdoors",
    "en": "Can I try this on?",
    "vi": "Tôi thử cái này được không?",
    "audio": "assets/audio/outdoors-try.mp3"
  },
  {
    "id": "outdoors-where",
    "category": "outdoors",
    "en": "Can you show me where it is?",
    "vi": "Bạn chỉ giúp tôi chỗ đó được không?",
    "audio": "assets/audio/outdoors-where.mp3"
  },
  {
    "id": "outdoors-moment",
    "category": "outdoors",
    "en": "Please give me a moment.",
    "vi": "Chờ tôi một chút nhé.",
    "audio": "assets/audio/outdoors-moment.m4a"
  },
  {
    "id": "outdoors-understand",
    "category": "outdoors",
    "en": "Sorry, I don’t understand.",
    "vi": "Xin lỗi, tôi không hiểu.",
    "audio": "assets/audio/outdoors-understand.m4a"
  },
  {
    "id": "outdoors-no-bag",
    "category": "outdoors",
    "en": "I don’t need a plastic bag.",
    "vi": "Tôi không cần túi ni-lông nhé.",
    "audio": "assets/audio/outdoors-no-bag.m4a"
  }
];
