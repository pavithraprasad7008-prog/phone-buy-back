import { Category, Brand, DeviceModel, DeviceVariant, ConditionInfo, Testimonial } from "../types";

export const CATEGORIES: Category[] = [
  {
    id: "mobile",
    name: "Mobile Phones",
    icon: "Smartphone",
    description: "Sell your iPhones, Galaxy, Pixel, and premium Android flagships for direct cash."
  },
  {
    id: "laptop",
    name: "Laptops",
    icon: "Laptop",
    description: "Recycle Windows, Linux, or heavy gaming rigs at maximum appraisal value."
  },
  {
    id: "tablet",
    name: "Tablets",
    icon: "Tablet",
    description: "Get immediate payouts on iPads, Galaxy Tabs, and premium pads."
  },
  {
    id: "macbook",
    name: "MacBooks",
    icon: "Monitor",
    description: "Premium buybacks for MacBook Pro, MacBook Air, and high-end Mac studios."
  }
];

export const BRANDS: Brand[] = [
  // Mobile brands
  { id: "apple-mobile", name: "Apple", categoryId: "mobile" },
  { id: "samsung-mobile", name: "Samsung", categoryId: "mobile" },
  { id: "oneplus-mobile", name: "OnePlus", categoryId: "mobile" },
  { id: "google-mobile", name: "Google Pixel", categoryId: "mobile" },
  { id: "xiaomi-mobile", name: "Xiaomi / Redmi", categoryId: "mobile" },
  { id: "realme-mobile", name: "Realme", categoryId: "mobile" },
  { id: "oppo-mobile", name: "Oppo", categoryId: "mobile" },
  { id: "vivo-mobile", name: "Vivo", categoryId: "mobile" },
  { id: "motorola-mobile", name: "Motorola", categoryId: "mobile" },
  { id: "nothing-mobile", name: "Nothing", categoryId: "mobile" },
  { id: "iqoo-mobile", name: "iQOO", categoryId: "mobile" },
  { id: "poco-mobile", name: "Poco", categoryId: "mobile" },

  // Laptop brands
  { id: "dell-laptop", name: "Dell", categoryId: "laptop" },
  { id: "hp-laptop", name: "HP", categoryId: "laptop" },
  { id: "lenovo-laptop", name: "Lenovo", categoryId: "laptop" },
  { id: "asus-laptop", name: "ASUS", categoryId: "laptop" },
  { id: "acer-laptop", name: "Acer", categoryId: "laptop" },
  { id: "msi-laptop", name: "MSI Gaming", categoryId: "laptop" },
  { id: "razer-laptop", name: "Razer", categoryId: "laptop" },
  { id: "lg-laptop", name: "LG Gram", categoryId: "laptop" },
  { id: "microsoft-laptop", name: "Microsoft Surface", categoryId: "laptop" },

  // Tablet brands
  { id: "apple-tablet", name: "Apple iPad", categoryId: "tablet" },
  { id: "samsung-tablet", name: "Samsung Galaxy Tab", categoryId: "tablet" },
  { id: "lenovo-tablet", name: "Lenovo Tab", categoryId: "tablet" },
  { id: "oneplus-tablet", name: "OnePlus Pad", categoryId: "tablet" },
  { id: "xiaomi-tablet", name: "Xiaomi Pad", categoryId: "tablet" },
  { id: "realme-tablet", name: "Realme Pad", categoryId: "tablet" },

  // MacBook brands
  { id: "apple-mac", name: "Apple MacBook", categoryId: "macbook" }
];

export const DEFAULT_MODELS: DeviceModel[] = [
  // Mobile - Apple
  { id: "iphone-15-pro", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 15 Pro Max", basePrice: 95000, releasedYear: 2023 },
  { id: "iphone-15-pro-std", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 15 Pro", basePrice: 85000, releasedYear: 2023 },
  { id: "iphone-15", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 15", basePrice: 58000, releasedYear: 2023 },
  { id: "iphone-15-plus", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 15 Plus", basePrice: 64000, releasedYear: 2023 },
  { id: "iphone-14-pro-max", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 14 Pro Max", basePrice: 72000, releasedYear: 2022 },
  { id: "iphone-14-pro", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 14 Pro", basePrice: 65000, releasedYear: 2022 },
  { id: "iphone-14", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 14", basePrice: 52000, releasedYear: 2022 },
  { id: "iphone-13-pro-max", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 13 Pro Max", basePrice: 59000, releasedYear: 2021 },
  { id: "iphone-13-pro", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 13 Pro", basePrice: 53000, releasedYear: 2021 },
  { id: "iphone-13", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 13", basePrice: 41000, releasedYear: 2021 },
  { id: "iphone-12", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 12", basePrice: 31000, releasedYear: 2020 },
  { id: "iphone-11", brandId: "apple-mobile", categoryId: "mobile", name: "iPhone 11", basePrice: 22000, releasedYear: 2019 },

  // Mobile - Samsung
  { id: "galaxy-s24-ultra", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy S24 Ultra", basePrice: 88000, releasedYear: 2024 },
  { id: "galaxy-s24-plus", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy S24 Plus", basePrice: 65000, releasedYear: 2024 },
  { id: "galaxy-s24", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy S24 5G", basePrice: 55000, releasedYear: 2024 },
  { id: "galaxy-s23-ultra", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy S23 Ultra", basePrice: 68000, releasedYear: 2023 },
  { id: "galaxy-s23", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy S23 5G", basePrice: 48000, releasedYear: 2023 },
  { id: "galaxy-fold-5", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy Z Fold 5", basePrice: 78000, releasedYear: 2023 },
  { id: "galaxy-flip-5", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy Z Flip 5", basePrice: 44000, releasedYear: 2023 },
  { id: "galaxy-s22-ultra", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy S22 Ultra", basePrice: 46000, releasedYear: 2022 },
  { id: "galaxy-a54", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy A54 5G", basePrice: 21000, releasedYear: 2023 },
  { id: "galaxy-a34", brandId: "samsung-mobile", categoryId: "mobile", name: "Galaxy A34 5G", basePrice: 15500, releasedYear: 2023 },

  // Mobile - OnePlus
  { id: "oneplus-12", brandId: "oneplus-mobile", categoryId: "mobile", name: "OnePlus 12", basePrice: 49000, releasedYear: 2024 },
  { id: "oneplus-12r", brandId: "oneplus-mobile", categoryId: "mobile", name: "OnePlus 12R", basePrice: 33000, releasedYear: 2024 },
  { id: "oneplus-open", brandId: "oneplus-mobile", categoryId: "mobile", name: "OnePlus Open Fold", basePrice: 79000, releasedYear: 2023 },
  { id: "oneplus-11-pro", brandId: "oneplus-mobile", categoryId: "mobile", name: "OnePlus 11 5G", basePrice: 38000, releasedYear: 2023 },
  { id: "oneplus-11r", brandId: "oneplus-mobile", categoryId: "mobile", name: "OnePlus 11R 5G", basePrice: 28000, releasedYear: 2023 },
  { id: "oneplus-10-pro", brandId: "oneplus-mobile", categoryId: "mobile", name: "OnePlus 10 Pro", basePrice: 24000, releasedYear: 2022 },
  { id: "oneplus-nord-3", brandId: "oneplus-mobile", categoryId: "mobile", name: "OnePlus Nord 3 5G", basePrice: 18500, releasedYear: 2023 },

  // Mobile - Google Pixel
  { id: "pixel-8-pro", brandId: "google-mobile", categoryId: "mobile", name: "Pixel 8 Pro", basePrice: 62000, releasedYear: 2023 },
  { id: "pixel-8", brandId: "google-mobile", categoryId: "mobile", name: "Pixel 8", basePrice: 44000, releasedYear: 2023 },
  { id: "pixel-7-pro", brandId: "google-mobile", categoryId: "mobile", name: "Pixel 7 Pro", basePrice: 34000, releasedYear: 2022 },
  { id: "pixel-7a", brandId: "google-mobile", categoryId: "mobile", name: "Pixel 7a", basePrice: 23500, releasedYear: 2023 },

  // Mobile - Xiaomi / Redmi
  { id: "xiaomi-14", brandId: "xiaomi-mobile", categoryId: "mobile", name: "Xiaomi 14 Ultra", basePrice: 75000, releasedYear: 2024 },
  { id: "xiaomi-14-std", brandId: "xiaomi-mobile", categoryId: "mobile", name: "Xiaomi 14", basePrice: 51000, releasedYear: 2024 },
  { id: "xiaomi-13-pro", brandId: "xiaomi-mobile", categoryId: "mobile", name: "Xiaomi 13 Pro", basePrice: 41000, releasedYear: 2023 },
  { id: "redmi-note-13-pro-plus", brandId: "xiaomi-mobile", categoryId: "mobile", name: "Redmi Note 13 Pro+", basePrice: 22000, releasedYear: 2024 },
  { id: "redmi-note-12-pro", brandId: "xiaomi-mobile", categoryId: "mobile", name: "Redmi Note 12 Pro 5G", basePrice: 14000, releasedYear: 2022 },

  // Mobile - Realme
  { id: "realme-gt5", brandId: "realme-mobile", categoryId: "mobile", name: "Realme GT 5 Pro", basePrice: 36000, releasedYear: 2023 },
  { id: "realme-12-pro-plus", brandId: "realme-mobile", categoryId: "mobile", name: "Realme 12 Pro+", basePrice: 20500, releasedYear: 2024 },
  { id: "realme-11-pro", brandId: "realme-mobile", categoryId: "mobile", name: "Realme 11 Pro+ 5G", basePrice: 15000, releasedYear: 2023 },

  // Mobile - Oppo
  { id: "oppo-find-n3", brandId: "oppo-mobile", categoryId: "mobile", name: "OPPO Find N3 Flip", basePrice: 53000, releasedYear: 2023 },
  { id: "oppo-reno11-pro", brandId: "oppo-mobile", categoryId: "mobile", name: "OPPO Reno 11 Pro", basePrice: 24500, releasedYear: 2024 },
  { id: "oppo-reno10-pro-plus", brandId: "oppo-mobile", categoryId: "mobile", name: "OPPO Reno 10 Pro+ 5G", basePrice: 22000, releasedYear: 2023 },

  // Mobile - Vivo
  { id: "vivo-x100-pro", brandId: "vivo-mobile", categoryId: "mobile", name: "Vivo X100 Pro", basePrice: 66000, releasedYear: 2024 },
  { id: "vivo-x90-pro", brandId: "vivo-mobile", categoryId: "mobile", name: "Vivo X90 Pro", basePrice: 42000, releasedYear: 2023 },
  { id: "vivo-v30-pro", brandId: "vivo-mobile", categoryId: "mobile", name: "Vivo V30 Pro", basePrice: 29500, releasedYear: 2024 },

  // Mobile - Motorola
  { id: "moto-edge-50-pro", brandId: "motorola-mobile", categoryId: "mobile", name: "Motorola Edge 50 Pro", basePrice: 26000, releasedYear: 2024 },
  { id: "moto-razr-40-ultra", brandId: "motorola-mobile", categoryId: "mobile", name: "Motorola Razr 40 Ultra", basePrice: 45000, releasedYear: 2023 },
  { id: "moto-edge-40", brandId: "motorola-mobile", categoryId: "mobile", name: "Motorola Edge 40 5G", basePrice: 16500, releasedYear: 2023 },

  // Mobile - Nothing
  { id: "nothing-phone-2", brandId: "nothing-mobile", categoryId: "mobile", name: "Nothing Phone (2)", basePrice: 27000, releasedYear: 2023 },
  { id: "nothing-phone-2a", brandId: "nothing-mobile", categoryId: "mobile", name: "Nothing Phone (2a)", basePrice: 16000, releasedYear: 2024 },
  { id: "nothing-phone-1", brandId: "nothing-mobile", categoryId: "mobile", name: "Nothing Phone (1)", basePrice: 15500, releasedYear: 2022 },

  // Mobile - iQOO
  { id: "iqoo-12", brandId: "iqoo-mobile", categoryId: "mobile", name: "iQOO 12", basePrice: 39000, releasedYear: 2023 },
  { id: "iqoo-neo9-pro", brandId: "iqoo-mobile", categoryId: "mobile", name: "iQOO Neo 9 Pro", basePrice: 26500, releasedYear: 2024 },
  { id: "iqoo-11", brandId: "iqoo-mobile", categoryId: "mobile", name: "iQOO 11 5G", basePrice: 29000, releasedYear: 2023 },

  // Mobile - Poco
  { id: "poco-x6-pro", brandId: "poco-mobile", categoryId: "mobile", name: "Poco X6 Pro 5G", basePrice: 18000, releasedYear: 2024 },
  { id: "poco-f5", brandId: "poco-mobile", categoryId: "mobile", name: "Poco F5 5G", basePrice: 15000, releasedYear: 2023 },

  // Laptops - Dell
  { id: "dell-xps-15", brandId: "dell-laptop", categoryId: "laptop", name: "Dell XPS 15 (Intel Core i9)", basePrice: 110000, releasedYear: 2023 },
  { id: "dell-xps-13", brandId: "dell-laptop", categoryId: "laptop", name: "Dell XPS 13 Plus OLED", basePrice: 96000, releasedYear: 2023 },
  { id: "dell-g15-gaming", brandId: "dell-laptop", categoryId: "laptop", name: "Dell G15 Ryzen 7 Gaming", basePrice: 48000, releasedYear: 2023 },
  { id: "dell-inspiron-14", brandId: "dell-laptop", categoryId: "laptop", name: "Dell Inspiron 14 Core i5", basePrice: 35000, releasedYear: 2022 },

  // Laptops - HP
  { id: "hp-spectre-x360", brandId: "hp-laptop", categoryId: "laptop", name: "HP Spectre x360 Convertible", basePrice: 85000, releasedYear: 2023 },
  { id: "hp-omen-16", brandId: "hp-laptop", categoryId: "laptop", name: "HP Omen 16 (Ryzen 7, RTX 4060)", basePrice: 67000, releasedYear: 2023 },
  { id: "hp-victus-15", brandId: "hp-laptop", categoryId: "laptop", name: "HP Victus 15 Core i5", basePrice: 31000, releasedYear: 2023 },
  { id: "hp-pavilion-15", brandId: "hp-laptop", categoryId: "laptop", name: "HP Pavilion 15 Ryzen 5", basePrice: 29000, releasedYear: 2022 },

  // Laptops - Lenovo
  { id: "lenovo-thinkpad-x1", brandId: "lenovo-laptop", categoryId: "laptop", name: "ThinkPad X1 Carbon Gen 11", basePrice: 98000, releasedYear: 2023 },
  { id: "lenovo-legion-5-pro", brandId: "lenovo-laptop", categoryId: "laptop", name: "Lenovo Legion Pro 5 Gen 8", basePrice: 74000, releasedYear: 2023 },
  { id: "lenovo-ideapad-3", brandId: "lenovo-laptop", categoryId: "laptop", name: "Lenovo IdeaPad Slim 3 Ryzen 5", basePrice: 24000, releasedYear: 2022 },

  // Laptops - ASUS
  { id: "asus-rog-g14", brandId: "asus-laptop", categoryId: "laptop", name: "ROG Zephyrus G14 (RTX 4060)", basePrice: 84000, releasedYear: 2023 },
  { id: "asus-zenbook-14", brandId: "asus-laptop", categoryId: "laptop", name: "Zenbook 14 OLED Core Ultra 7", basePrice: 71000, releasedYear: 2024 },
  { id: "asus-tuf-f15", brandId: "asus-laptop", categoryId: "laptop", name: "ASUS TUF Gaming F15 Core i5", basePrice: 36000, releasedYear: 2022 },

  // Laptops - Acer
  { id: "acer-predator-helios", brandId: "acer-laptop", categoryId: "laptop", name: "Predator Helios 16 Core i9", basePrice: 105000, releasedYear: 2023 },
  { id: "acer-nitro-v", brandId: "acer-laptop", categoryId: "laptop", name: "Acer Nitro V Gaming Core i5", basePrice: 39000, releasedYear: 2023 },
  { id: "acer-aspire-5", brandId: "acer-laptop", categoryId: "laptop", name: "Acer Aspire 5 Ryzen 5", basePrice: 21500, releasedYear: 2022 },

  // Laptops - MSI Gaming
  { id: "msi-katana-15", brandId: "msi-laptop", categoryId: "laptop", name: "MSI Katana 15 (RTX 4070)", basePrice: 71000, releasedYear: 2023 },
  { id: "msi-cyborg-15", brandId: "msi-laptop", categoryId: "laptop", name: "MSI Cyborg 15 Core i7", basePrice: 42000, releasedYear: 2023 },

  // Laptops - Razer
  { id: "razer-blade-16", brandId: "razer-laptop", categoryId: "laptop", name: "Razer Blade 16 (RTX 4080)", basePrice: 175000, releasedYear: 2023 },
  { id: "razer-blade-14", brandId: "razer-laptop", categoryId: "laptop", name: "Razer Blade 14 (Ryzen 9)", basePrice: 125000, releasedYear: 2023 },

  // Laptops - LG Gram
  { id: "lg-gram-16", brandId: "lg-laptop", categoryId: "laptop", name: "LG Gram 16 Ultra-Lightweight", basePrice: 62000, releasedYear: 2023 },

  // Laptops - Microsoft Surface
  { id: "surface-laptop-5", brandId: "microsoft-laptop", categoryId: "laptop", name: "Surface Laptop 5 Intel i7", basePrice: 74000, releasedYear: 2022 },
  { id: "surface-pro-9", brandId: "microsoft-laptop", categoryId: "laptop", name: "Surface Pro 9 i5/16GB", basePrice: 58000, releasedYear: 2022 },

  // Tablets - Apple
  { id: "ipad-pro-11", brandId: "apple-tablet", categoryId: "tablet", name: "iPad Pro 11-inch (M2 Chip)", basePrice: 65000, releasedYear: 2022 },
  { id: "ipad-pro-12", brandId: "apple-tablet", categoryId: "tablet", name: "iPad Pro 12.9-inch (M2 Chip)", basePrice: 84000, releasedYear: 2022 },
  { id: "ipad-air-5", brandId: "apple-tablet", categoryId: "tablet", name: "iPad Air (5th Gen, M1)", basePrice: 42000, releasedYear: 2022 },
  { id: "ipad-10", brandId: "apple-tablet", categoryId: "tablet", name: "iPad 10.9-inch (10th Gen)", basePrice: 28500, releasedYear: 2022 },
  { id: "ipad-mini-6", brandId: "apple-tablet", categoryId: "tablet", name: "iPad Mini 6 8.3-inch", basePrice: 29000, releasedYear: 2021 },

  // Tablets - Samsung
  { id: "galaxy-tab-s9-ultra", brandId: "samsung-tablet", categoryId: "tablet", name: "Galaxy Tab S9 Ultra 5G", basePrice: 78000, releasedYear: 2023 },
  { id: "galaxy-tab-s9", brandId: "samsung-tablet", categoryId: "tablet", name: "Galaxy Tab S9 Plus", basePrice: 58000, releasedYear: 2023 },
  { id: "galaxy-tab-s8", brandId: "samsung-tablet", categoryId: "tablet", name: "Galaxy Tab S8 LTE", basePrice: 34000, releasedYear: 2022 },
  { id: "galaxy-tab-a9", brandId: "samsung-tablet", categoryId: "tablet", name: "Galaxy Tab A9+ WiFi", basePrice: 11000, releasedYear: 2023 },

  // Tablets - Lenovo Lenovo Tab
  { id: "lenovo-tab-p12", brandId: "lenovo-tablet", categoryId: "tablet", name: "Lenovo Tab P12 Pro 12.7\"", basePrice: 23000, releasedYear: 2023 },
  { id: "lenovo-tab-m10", brandId: "lenovo-tablet", categoryId: "tablet", name: "Lenovo Tab M10 Plus Gen 3", basePrice: 95000, releasedYear: 2022 },

  // Tablets - OnePlus Pad
  { id: "oneplus-pad", brandId: "oneplus-tablet", categoryId: "tablet", name: "OnePlus Pad Premium", basePrice: 26500, releasedYear: 2023 },
  { id: "oneplus-pad-go", brandId: "oneplus-tablet", categoryId: "tablet", name: "OnePlus Pad Go LTE", basePrice: 12500, releasedYear: 2023 },

  // Tablets - Xiaomi Pad
  { id: "xiaomi-pad-6", brandId: "xiaomi-tablet", categoryId: "tablet", name: "Xiaomi Pad 6 (Snapdragon 870)", basePrice: 18500, releasedYear: 2023 },
  { id: "redmi-pad-se", brandId: "xiaomi-tablet", categoryId: "tablet", name: "Redmi Pad SE WiFi", basePrice: 8500, releasedYear: 2023 },

  // Tablets - Realme Pad
  { id: "realme-pad-2", brandId: "realme-tablet", categoryId: "tablet", name: "Realme Pad 2 11.5\"", basePrice: 11500, releasedYear: 2023 },

  // MacBooks - Apple
  { id: "macbook-pro-m3-14", brandId: "apple-mac", categoryId: "macbook", name: "MacBook Pro 14\" (Apple M3, 8-Core)", basePrice: 135000, releasedYear: 2023 },
  { id: "macbook-pro-m3-max-16", brandId: "apple-mac", categoryId: "macbook", name: "MacBook Pro 16\" (M3 Max, 16-Core)", basePrice: 215000, releasedYear: 2023 },
  { id: "macbook-air-m3-15", brandId: "apple-mac", categoryId: "macbook", name: "MacBook Air 15\" (Apple M3 Chip)", basePrice: 98000, releasedYear: 2024 },
  { id: "macbook-air-m2-13", brandId: "apple-mac", categoryId: "macbook", name: "MacBook Air 13\" (Apple M2)", basePrice: 82000, releasedYear: 2022 },
  { id: "macbook-pro-m2-13", brandId: "apple-mac", categoryId: "macbook", name: "MacBook Pro 13\" (Apple M2 Chip)", basePrice: 89000, releasedYear: 2022 },
  { id: "macbook-pro-m1-16", brandId: "apple-mac", categoryId: "macbook", name: "MacBook Pro 16\" (Apple M1 Pro)", basePrice: 98000, releasedYear: 2021 },
  { id: "macbook-air-m1-13", brandId: "apple-mac", categoryId: "macbook", name: "MacBook Air 13\" (Apple M1 Chip)", basePrice: 53000, releasedYear: 2020 }
];

export const DEFAULT_VARIANTS: DeviceVariant[] = [
  // iPhone 15 Pro Max
  { id: "v-15pm-256", modelId: "iphone-15-pro", name: "256 GB Storage", priceOffset: 0 },
  { id: "v-15pm-512", modelId: "iphone-15-pro", name: "512 GB Storage", priceOffset: 12000 },
  { id: "v-15pm-1tb", modelId: "iphone-15-pro", name: "1 TB Storage", priceOffset: 25000 },

  // iPhone 14
  { id: "v-14-128", modelId: "iphone-14", name: "128 GB Storage", priceOffset: 0 },
  { id: "v-14-256", modelId: "iphone-14", name: "256 GB Storage", priceOffset: 6000 },

  // iPhone 13
  { id: "v-13-128", modelId: "iphone-13", name: "128 GB Storage", priceOffset: 0 },
  { id: "v-13-256", modelId: "iphone-13", name: "256 GB Storage", priceOffset: 4500 },

  // Galaxy S24 Ultra
  { id: "v-s24u-256", modelId: "galaxy-s24-ultra", name: "12 GB RAM / 256 GB", priceOffset: 0 },
  { id: "v-s24u-512", modelId: "galaxy-s24-ultra", name: "12 GB RAM / 512 GB", priceOffset: 10000 },
  { id: "v-s24u-1tb", modelId: "galaxy-s24-ultra", name: "12 GB RAM / 1 TB", priceOffset: 22000 },

  // Galaxy S23
  { id: "v-s23-128", modelId: "galaxy-s23", name: "8 GB RAM / 128 GB", priceOffset: 0 },
  { id: "v-s23-256", modelId: "galaxy-s23", name: "8 GB RAM / 256 GB", priceOffset: 5000 },

  // Dell XPS 15
  { id: "v-xps-32-1tb", modelId: "dell-xps-15", name: "32GB RAM / 1TB SSD", priceOffset: 0 },
  { id: "v-xps-64-2tb", modelId: "dell-xps-15", name: "64GB RAM / 2TB SSD", priceOffset: 18000 },

  // MacBook Pro M3 14"
  { id: "v-m3-8-512", modelId: "macbook-pro-m3-14", name: "8GB Unified / 512GB SSD", priceOffset: 0 },
  { id: "v-m3-16-1tb", modelId: "macbook-pro-m3-14", name: "16GB Unified / 1TB SSD", priceOffset: 16000 },
  { id: "v-m3-24-1tb", modelId: "macbook-pro-m3-14", name: "24GB Unified / 2TB SSD", priceOffset: 34000 },

  // MacBook Air M2 13"
  { id: "v-m2a-8-256", modelId: "macbook-air-m2-13", name: "8GB Unified / 256GB SSD", priceOffset: 0 },
  { id: "v-m2a-16-512", modelId: "macbook-air-m2-13", name: "16GB Unified / 512GB SSD", priceOffset: 12000 }
];

export const CONDITIONS: ConditionInfo[] = [
  {
    type: "like-new",
    name: "Like New",
    description: "Flawless screen & body, completely operational, zero scratches, original accessories, 100% battery health.",
    multiplier: 1.0
  },
  {
    type: "good",
    name: "Good / Normal",
    description: "Minor signs of use, light pocket scratches, 100% operational with original functional screen, solid battery.",
    multiplier: 0.85
  },
  {
    type: "damaged",
    name: "Damaged / Scratched",
    description: "Cracked glass/back panel, deep housing dents, minor display bleeding or lines, still fully operational.",
    multiplier: 0.55
  },
  {
    type: "not-working",
    name: "Dead / Non-Functional",
    description: "Severe issues (not powering on, faulty motherboard, heavily water-damaged, broken touch, bios locked).",
    multiplier: 0.22
  }
];

export const CITIES = [
  "Bangalore", "Mumbai", "Delhi-NCR", "Hyderabad",
  "Chennai", "Pune", "Kolkata", "Ahmedabad",
  "Chandigarh", "Jaipur", "Lucknow", "Coimbatore"
];

export const REVIEWS: Testimonial[] = [
  {
    id: "rev-1",
    name: "Arjun Mehta",
    rating: 5,
    comment: "Extremely smooth process selling my old OnePlus 11R. The agent arrived right on schedule in Indiranagar, verified the phone in 5 minutes, and credited the UPI money immediately on the spot!",
    deviceSold: "OnePlus 11R 5G (8GB/256GB)",
    payout: 25500,
    avatarLetter: "A"
  },
  {
    id: "rev-2",
    name: "Priyanka Sen",
    rating: 5,
    comment: "I was hesitant to sell my damaged iPhone 13. Phone Buy Back offered a transparent price online and stuck to it during doorstep inspection. Really impressive integrity and high customer service standards.",
    deviceSold: "iPhone 13 (128 GB)",
    payout: 22800,
    avatarLetter: "P"
  },
  {
    id: "rev-3",
    name: "Siddharth Rao",
    rating: 5,
    comment: "Traded in my bulky Dell XPS 15 laptop that was lying in the cupboard. Got a decent ₹88,000 credit instantly in Chennai. Eco-friendly data destruction certificate was sent 3 hours later. Awesome!",
    deviceSold: "Dell XPS 15 (32GB/1TB)",
    payout: 88000,
    avatarLetter: "S"
  },
  {
    id: "rev-4",
    name: "Meera Nair",
    rating: 4,
    comment: "Seamless flow! Got my MacBook Air M2 picked up from Pune. The price was slightly revised since my screen had structural hairline wear, but it was still higher than local retail stores.",
    deviceSold: "MacBook Air M2 (16GB/512GB)",
    payout: 78000,
    avatarLetter: "M"
  }
];
