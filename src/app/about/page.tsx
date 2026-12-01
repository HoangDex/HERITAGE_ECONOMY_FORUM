import { Metadata } from "next";
import { aboutService, AboutPageView } from "@/features/about";
import { homeService } from "@/features/home";

// Tối ưu hóa hiệu năng render: Kích hoạt Incremental Static Regeneration (ISR) mỗi 60s
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Giới thiệu – Về Diễn đàn Kinh tế Di sản (HEF)",
  description:
    "Tìm hiểu về tôn chỉ, tầm nhìn, sứ mệnh, Hội đồng Diễn đàn, Ban Điều hành chuyên trách và mạng lưới đối tác đồng hành kiến tạo giá trị kinh tế di sản văn hóa bền vững.",
  openGraph: {
    title: "Giới thiệu – Về Diễn đàn Kinh tế Di sản (HEF)",
    description: "Tôn chỉ, sứ mệnh, Hội đồng Diễn đàn và mạng lưới đối tác đồng hành tại Việt Nam.",
  },
};

export default async function AboutPage() {
  const [data, homePartners] = await Promise.all([
    aboutService.getAboutPageData(),
    homeService.getPartners(),
  ]);

  return <AboutPageView initialData={data} homePartners={homePartners} />;
}
