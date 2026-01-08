import TickerLine from "../../Components/News/News";
import CustomerReviewsSection from "../../Components/Sections/CustomerReviewsSection/CustomerReviewsSection";
import FancyDivider from "../../Components/Sections/FancyDivider/FancyDivider";
import FeaturesIconsSection from "../../Components/Sections/FeaturesIconsSection/FeaturesIconsSection";
import ImageSlider from "../../Components/Sections/ImageSlider/ImageSlider";
import MostOrderedSection from "../../Components/Sections/MostOrderedSection/MostOrderedSection";
import Section2 from "../../Components/Sections/Section2/Section2";
import SectionTitle from "../../Components/SectionTitle/SectionTitle";
function Home() {
  return (
    <div className="home">
      <TickerLine />
      <ImageSlider />
      <SectionTitle
        title="اكتشفي روعة الأناقة"
        description="اكتشفي أحدث التصاميم الفاخرة والخامات المميزة التي تناسب كل مناسبة."
      />
      <Section2 />

      <FancyDivider />
      <MostOrderedSection />
      <FeaturesIconsSection />
      <CustomerReviewsSection />
    </div>
  );
}

export default Home;
