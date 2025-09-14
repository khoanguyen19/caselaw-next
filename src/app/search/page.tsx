"use client";

import { useState } from "react";

const hsCodeData = [
  {
    code: "03011111",
    name: "Cá chuột ba sọc (Botia) (Chromobotia macracanthus)(SEN)",
    category: "Loại khác",
  },
  {
    code: "03011119",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03011191",
    name: "Cá chép Koi (Cyprinus carpio)",
    category: "Cá sống",
  },
  {
    code: "03011192",
    name: "Cá vàng (Carassius auratus)",
    category: "Cá sống",
  },
  {
    code: "03011193",
    name: "Cá choi Thái Lan (Beta splendens)",
    category: "Cá sống",
  },
  {
    code: "03011194",
    name: "Cá tai tượng đá beo (Astronotus ocellatus)",
    category: "Cá sống",
  },
  {
    code: "03011195",
    name: "Cá rồng (Scleropages formosus)",
    category: "Cá sống",
  },
  {
    code: "03011196",
    name: "Cá rồng trần châu (Scleropages jardini) (SEN)",
    category: "Cá sống",
  },
  {
    code: "03011199",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03011910",
    name: "Cá bột",
    category: "Cá sống",
  },
  {
    code: "03011991",
    name: "Cá hồng y Banggai (Pterogagon kauderini) (SEN)",
    category: "Cá sống",
  },
  {
    code: "03011992",
    name: "Cá bằng chài vân sóng (Cheilinus undulatus) (SEN)",
    category: "Cá sống",
  },
  {
    code: "03011999",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03019100",
    name: "Cá hồi chấm (trout) (Salmo trutta, Oncorhynchus mykiss, Oncorhynchus clarki, Oncorhynchus aguabonita, Oncorhynchus gilae, Oncorhynchus apache và Oncorhynchus chrysogaster)",
    category: "Cá hồi",
  },
  {
    code: "03019200",
    name: "Cá chình (Anguilla spp.)",
    category: "Cá chình",
  },
  {
    code: "03019310",
    name: "Cá nhãn giống, tôr cá bột (SEN)",
    category: "Cá giống",
  },
  {
    code: "03019390",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03019390",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03019400",
    name: "Cá ngừ vây xanh Đại Tây Dương và Thái Bình Dương (Thunnus thynnus, Thunnus orientalis)",
    category: "Cá ngừ",
  },
  {
    code: "03019500",
    name: "Cá ngừ vây xanh phương Nam (Thunnus maccoyii)",
    category: "Cá ngừ",
  },
  {
    code: "03019911",
    name: "Để nhân giống (SEN)",
    category: "Cá giống",
  },
  {
    code: "03019919",
    name: "Loại khác (SEN)",
    category: "Loại khác",
  },
  {
    code: "03019921",
    name: "Để nhân giống (SEN)",
    category: "Cá giống",
  },
  {
    code: "03019929",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03019941",
    name: "Cá rô phi (Oreochromis spp.) (SEN)",
    category: "Cá rô phi",
  },
  {
    code: "03019942",
    name: "Cá chép khác, để nhân giống (SEN)",
    category: "Cá giống",
  },
  {
    code: "03019949",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03019951",
    name: "Cá măng biển để nhân giống (SEN)",
    category: "Cá giống",
  },
  {
    code: "03019952",
    name: "Cá mú (SEN)",
    category: "Cá mú",
  },
  {
    code: "03019959",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03019990",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03021100",
    name: "Cá hồi chấm (trout) (Salmo trutta, Oncorhynchus mykiss, Oncorhynchus clarki, Oncorhynchus aguabonita, Oncorhynchus gilae, Oncorhynchus apache và Oncorhynchus chrysogaster)",
    category: "Cá hồi",
  },
  {
    code: "03021300",
    name: "Cá hồi Thái Bình Dương (Oncorhynchus nerka, Oncorhynchus gorbuscha, Oncorhynchus keta, Oncorhynchus tschawytscha, Oncorhynchus kisutch, Oncorhynchus masou và Oncorhynchus rhodurus)",
    category: "Cá hồi",
  },
  {
    code: "03021400",
    name: "Cá hồi Đại Tây Dương (Salmo salar) và cá hồi sông Đa-nuýp (Hucho hucho)",
    category: "Cá hồi",
  },
  {
    code: "03021900",
    name: "Loại khác",
    category: "Loại khác",
  },
  {
    code: "03022100",
    name: "Cá bơn lưỡi ngựa (Halibut) (Reinhardtius hippoglossoides, Hippoglossus hippoglossus, Hippoglossus stenolepis)",
    category: "Cá bơn",
  },
  {
    code: "03022200",
    name: "Cá bơn sao (Pleuronectes platessa)",
    category: "Cá bơn",
  },
  {
    code: "03022300",
    name: "Cá bơn sole (Solea spp.)",
    category: "Cá bơn",
  },
  {
    code: "03022400",
    name: "Cá bơn turbot (Psetta maxima)",
    category: "Cá bơn",
  },
];

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTax, setSelectedTax] = useState("all");
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const filteredData = hsCodeData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.includes(searchTerm);
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpanded = (code: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(code)) {
      newExpanded.delete(code);
    } else {
      newExpanded.add(code);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm mb-6 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Kết quả tìm kiếm</span>
            <div className="border-b-2 border-blue-500 pb-2">
              <span className="text-blue-600 font-medium">
                Tất cả ({filteredData.length} mã HS)
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Tìm kiếm mã HS khác"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="bg-gray-100 hover:bg-gray-200 p-2 rounded-md">
              🔍
            </button>
          </div>
        </div>

        <div className="text-sm text-gray-600 mb-4">
          <span className="text-red-500">Lưu kết quả</span>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="text-red-500 text-sm">
            Chương 03 - Cá và động vật giáp xác, động vật thân mềm và động vật
            thủy sinh không xương sống khác
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">0301 - Cá sống</option>
              <option value="Cá sống">Cá sống</option>
              <option value="Loại khác">Loại khác</option>
              <option value="Cá hồi">Cá hồi</option>
              <option value="Cá chình">Cá chình</option>
              <option value="Cá giống">Cá giống</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={selectedTax}
              onChange={(e) => setSelectedTax(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Thuế nhập khẩu ▼</option>
              <option value="0">0%</option>
              <option value="5">5%</option>
              <option value="10">10%</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <select className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Sắc thuế phải nộp khác ▼</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="divide-y divide-gray-200">
          {filteredData.map((item, index) => (
            <div
              key={item.code}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-mono">
                    {item.code}
                  </div>
                  <div className="flex-1">
                    <span className="text-gray-900">{item.name}</span>
                  </div>
                </div>
                <button
                  onClick={() => toggleExpanded(item.code)}
                  className="ml-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  {expandedItems.has(item.code) ? (
                    <span className="text-gray-500">−</span>
                  ) : (
                    <span className="text-gray-500">+</span>
                  )}
                </button>
              </div>

              {expandedItems.has(item.code) && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Mã HS:</span>
                      <div className="text-gray-900">{item.code}</div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Mô tả:</span>
                      <div className="text-gray-900">{item.name}</div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">
                        Thuế NK:
                      </span>
                      <div className="text-gray-900">0%</div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">
                        Thuế GTGT:
                      </span>
                      <div className="text-gray-900">10%</div>
                    </div>
                  </div>

                  <div className="mt-4 flex space-x-2">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                      Xem chi tiết
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-50 transition-colors">
                      Lưu mã
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Hiển thị {filteredData.length} kết quả
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
            ← Trước
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">
            1
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
            2
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
            3
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
            Sau →
          </button>
        </div>
      </div>
    </div>
  );
}
