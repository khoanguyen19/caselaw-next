import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cơ sở dữ liệu pháp lý Việt Nam và quốc tế - Caselaw.vn",
    template: "%s | Caselaw",
  },
  description:
    "Cơ sở dữ liệu pháp lý toàn diện tại Caselaw.vn: tra cứu văn bản pháp luật, bản án, hợp đồng mẫu, mã HS, biểu thuế và công cụ pháp lý - chính xác, cập nhật, dễ sử dụng.",
  keywords:
    "Caselaw, Cơ sở dữ liệu pháp lý, pháp lý, tra cứu, mã HS, công cụ pháp lý, văn bản pháp luật, bản án, hợp đồng mẫu, biểu thuế, Việt Nam, quốc tế",
  authors: [{ name: "Caselaw" }],
  creator: "Caselaw",
  publisher: "Caselaw",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Caselaw",
    title: "Cơ sở dữ liệu pháp lý Việt Nam và quốc tế - Caselaw.vn",
    description:
      "Cơ sở dữ liệu pháp lý toàn diện tại Caselaw.vn: tra cứu văn bản pháp luật, bản án, hợp đồng mẫu, mã HS, biểu thuế và công cụ pháp lý - chính xác, cập nhật, dễ sử dụng.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://your-domain.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Navigation Header for embedding context */}
        <nav className="bg-blue-600 text-white p-4 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div className="font-bold text-xl">Caselaw</div>
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="hover:text-blue-200">
                Home
              </Link>
              <Link href="/search/" className="hover:text-blue-200">
                Tra cứu HS
              </Link>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Caselaw</h3>
                <p className="text-gray-300">
                  Cơ sở dữ liệu pháp lý toàn diện, cung cấp công cụ tra cứu văn
                  bản pháp luật, bản án, hợp đồng mẫu, mã HS và biểu thuế.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Thông tin</h4>
                <p className="text-gray-300">123 Main Street, Suite 400</p>
                <p className="text-gray-300">City, State 12345</p>
                <p className="text-gray-300">(555) 123-4567</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Lĩnh vực thực hành</h4>
                <div className="text-gray-300 space-y-1">
                  <p>Văn bản pháp luật</p>
                  <p>Bản án</p>
                  <p>Hợp đồng mẫu</p>
                  <p>Công cụ trực tuyến</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Caselaw. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
