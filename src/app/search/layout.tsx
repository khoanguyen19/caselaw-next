import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tra cứu mã HS | Hệ thống tra cứu",
  description:
    "Tra cứu và tìm kiếm mã hàng hóa HS với giao diện thân thiện và dễ sử dụng.",
  keywords: "tra cứu, mã HS, hàng hóa, tìm kiếm, customs",
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
