import MarqueeBar from "@/components/common/marqueeBar/marqueeBar";
import BmiPage from "../bmi-page/bmiPage";
import GetYourPlanToday from "../getYourPlanToday/getYourPlanToday";
import Price from "../price/price";
import Videopage from "../videopgae/videopage";
import Hero from "./hero/hero";
const Homepage = () => {
  return (
    <div className="homepage_design">
      <Hero />
      <MarqueeBar />
      <BmiPage />
      <Price/>
      <Videopage/>
      <GetYourPlanToday/>
    </div>
  );
};

export default Homepage;
