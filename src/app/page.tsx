import { Metadata } from "next";
import { awardsService } from "@/features/awards";
import { homeService, HomePageView } from "@/features/home";

// Tối ưu hóa hiệu năng render: Kích hoạt Incremental Static Regeneration (ISR) mỗi 60s
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Diễn đàn Kinh tế Di sản | Heritage Economy Forum",
  description:
    "Di sản kiến tạo giá trị – Phát triển hướng tương lai. Nền tảng kết nối tri thức, nguồn lực và sáng kiến phát huy giá trị di sản, thúc đẩy kinh tế sáng tạo và phát triển bền vững.",
  openGraph: {
    title: "Diễn đàn Kinh tế Di sản | Heritage Economy Forum",
    description:
      "Di sản kiến tạo giá trị – Phát triển hướng tương lai. Nền tảng đối thoại và kết nối uy tín về kinh tế di sản tại Việt Nam.",
  },
};

export default async function HomePage() {
  const [data, awards] = await Promise.all([
    homeService.getHomePageData(),
    awardsService.getAwardsPageData(),
  ]);

  return <HomePageView initialData={data} awardCategories={awards.categories} />;
}
