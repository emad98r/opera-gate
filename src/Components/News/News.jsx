import "./news.scss";

export default function TickerLine() {
  const lines = [
    "عباية تُكمِل أناقتك… بخامات تروي رفاهيتك.",
    "أناقة يومك تبدأ من عباية تُشبهك.",
    "تسوقى عبايات راقية… صُممت لتدوم.",
    "جمال التفاصيل… يكتمل مع كل خطوة.",
    "عبايات تجمع بين الفخامة والبساطة.",
    "خامة مميزة، قصّة متقنة، وأناقة بلا مجهود.",
    "أهلاً بك فى عالم الأناقة الراقية.",
    "اختارى إطلالة تُعبّر عن ذوقك.",
  ];

  return (
    <div className="ticker">
      <div className="ticker__track">
        {lines.map((line, i) => (
          <span key={i} className="ticker__item">
            {line} •
          </span>
        ))}
        {/* Duplicate for true infinite loop */}
        {lines.map((line, i) => (
          <span key={"dup-" + i} className="ticker__item">
            {line} •
          </span>
        ))}
      </div>
    </div>
  );
}
