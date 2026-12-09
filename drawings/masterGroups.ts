import { MasterDrawingGroup } from './types';

export const MASTER_DRAWING_GROUPS: Record<string, MasterDrawingGroup> = {
  'to-hop-master-3-tang-may-rang-cao-dai-nguyen-va-day-chuyen-vsattp': {
    parentSlug: 'to-hop-master-3-tang-may-rang-cao-dai-nguyen-va-day-chuyen-vsattp',
    title: 'Tổ Hợp Master 3 Tầng Kỹ Thuật (Cao Đài Nguyên & VSATTP)',
    description: 'Bản vẽ lớn tổng thể gồm 3 phân tầng kỹ thuật và cụm phễu bóc tách độc lập',
    childSlugs: [
      {
        slug: 'chi-tiet-che-tao-may-rang-cao-dai-nguyen-anh-hue',
        roleLabel: 'Tầng 1: Chi Tiết Gia Công Chế Tạo Cơ Khí',
      },
      {
        slug: 'so-do-day-chuyen-rang-xay-1-chieu-chuan-vsattp',
        roleLabel: 'Tầng 2: Sơ Đồ Quy Trình Rang Xay 1 Chiều VSATTP',
      },
      {
        slug: 'cum-may-rang-hoan-chinh-va-truyen-dong-d1100',
        roleLabel: 'Tầng 3: Cụm Máy Rang Hoàn Chỉnh & Truyền Động Ø1100',
      },
      {
        slug: 'to-hop-4-cum-pheu-nap-con-va-co-chuyen-vuong-tron',
        roleLabel: 'Bóc tách: 4 Cụm Phễu Nạp Côn & Co Vuông - Tròn',
      },
    ],
  },
  'to-hop-master-ma-tran-mat-bich-vom-va-buong-rang': {
    parentSlug: 'to-hop-master-ma-tran-mat-bich-vom-va-buong-rang',
    title: 'Đại Tổ Hợp Master: Ma Trận Mặt Bích Vòm & Buồng Rang',
    description: 'Bản vẽ lớn bao trùm toàn bộ các cụm mặt bích vòm, trục rãnh then và trống rang',
    childSlugs: [
      {
        slug: 'ma-tran-5-bo-mat-bich-va-vo-boc-may-rang',
        roleLabel: 'Phân hệ 1: Ma Trận 5 Bộ Mặt Bích & Vỏ Bọc',
      },
      {
        slug: 'mat-bich-va-vo-boc-anh-tam',
        roleLabel: 'Phân hệ 2: Chi Tiết Mặt Bích & Vỏ Bọc (Anh Tâm)',
      },
      {
        slug: 'chi-tiet-mat-bich-vom-phoi-tam-6-20li',
        roleLabel: 'Phân hệ 3: Chi Tiết Bích Vòm Phôi Tấm 6-20 Li',
      },
      {
        slug: 'cum-trong-rang-d1100-va-vanh-bich-vong-chia',
        roleLabel: 'Phân hệ 4: Cụm Trống Rang Ø1100 & Vành Bích Vòng Chia',
      },
      {
        slug: 'chi-tiet-bich-tam-va-truc-phay-4-ranh',
        roleLabel: 'Phân hệ 5: Bích Tấm 6-14 Li & Trục Phay 4 Rãnh Then',
      },
      {
        slug: 'chi-tiet-may-rang-120kg-tieu-chuan',
        roleLabel: 'Phân hệ 6: Chi Tiết Máy Rang 120kg Tiêu Chuẩn',
      },
      {
        slug: 'chi-tiet-may-rang-60kg-tieu-chuan',
        roleLabel: 'Phân hệ 7: Chi Tiết Máy Rang 60kg Tiêu Chuẩn',
      },
      {
        slug: 'chi-tiet-may-rang-120kg-anh-thao',
        roleLabel: 'Phân hệ 8: Chi Tiết Máy Rang 120kg (Anh Thao)',
      },
      {
        slug: 'chi-tiet-may-rang-120kg-anh-tam',
        roleLabel: 'Phân hệ 9: Chi Tiết Máy Rang 120kg (Anh Tâm)',
      },
      {
        slug: 'may-rang-120kg-than-da',
        roleLabel: 'Phân hệ 10: Mặt Bích & Vỏ Bọc 120kg Than Đá',
      },
    ],
  },
  'to-hop-che-tao-khung-be-4-chan-va-buong-rang-d1100': {
    parentSlug: 'to-hop-che-tao-khung-be-4-chan-va-buong-rang-d1100',
    title: 'Tổ Hợp Chế Tạo Khung Bệ 4 Chân & Buồng Trống Rang Ø1100',
    description: 'Bản vẽ lớn đồng bộ khung bệ dầm hộp và buồng trống rang',
    childSlugs: [
      {
        slug: 'to-hop-3-hinh-chieu-buong-trong-va-khung-be-chan-1253',
        roleLabel: 'Chi tiết 1: 3 Hình Chiếu Buồng Trống & Khung Bệ 1253mm',
      },
      {
        slug: 'be-may-4-chan-va-cap-mat-bich-vanh-tron-minh-an',
        roleLabel: 'Chi tiết 2: Bệ Máy 4 Chân & Bích Vành Tròn Minh Ân',
      },
      {
        slug: 'kich-thuoc-be-do-va-mat-bich-16li',
        roleLabel: 'Chi tiết 3: Kích Thước Bệ Đỡ 16li Góc 35°',
      },
    ],
  },
  'tong-the-3-hinh-chieu-cum-may-rang': {
    parentSlug: 'tong-the-3-hinh-chieu-cum-may-rang',
    title: 'Tổng Thể 3 Hình Chiếu Cụm Máy Rang & 9 Bản Vẽ Bóc Tách',
    description: 'Tập hợp bản vẽ tổng thể 3 hình chiếu cùng các cụm bóc tách nằm trong vùng chiếu',
    childSlugs: [
      {
        slug: 'hinh-chieu-canh-buong-rang',
        roleLabel: 'Cụm 1: Hình Chiếu Cạnh Buồng Rang & Phễu Nạp',
      },
      {
        slug: 'cum-truyen-dong-puly-dai-dinh',
        roleLabel: 'Cụm 2: Bộ Truyền Động Puly Đai Đỉnh',
      },
      {
        slug: 'khung-be-hop-3-khoang-va-mat-bich-360',
        roleLabel: 'Cụm 3: Khung Bệ Hộp 3 Khoang & Bích 360',
      },
      {
        slug: 'chi-tiet-khai-trien-pheu-con-chuyen-tiep',
        roleLabel: 'Cụm 4: Khai Triển 4 Phễu Côn Chuyển Tiếp',
      },
      {
        slug: 'bon-chua-va-lam-nguoi-ca-phe-d900',
        roleLabel: 'Cụm 5: Bồn Chứa & Làm Nguội Ø900',
      },
      {
        slug: 'cum-canh-dao-day-cong-va-nan-giang',
        roleLabel: 'Cụm 6: Cánh Đảo Đáy Cong & Nan Giằng',
      },
      {
        slug: 'cum-pheu-nap-con-va-co-chuyen-vuong-tron',
        roleLabel: 'Cụm 7: Phễu Nạp Côn & Hộp Vuông - Tròn',
      },
      {
        slug: 'can-gat-khoa-va-chot-keo-tay-cua-xa',
        roleLabel: 'Cụm 8: Cần Gạt Khóa & Chốt Kéo Cửa Xả',
      },
      {
        slug: 'chi-tiet-mang-nap-day-va-khai-trien-phoi-ton',
        roleLabel: 'Cụm 9: Máng Nạp Đáy 60kg & Khai Triển Tôn',
      },
    ],
  },
  'cum-mang-phoi-inox-201-day-2li-va-mat-bich-anh-tam': {
    parentSlug: 'cum-mang-phoi-inox-201-day-2li-va-mat-bich-anh-tam',
    title: 'Tổ Hợp Máng Phơi Inox 201 & Khai Triển Phôi Chấn',
    description: 'Bản vẽ tổng hợp máng phơi và các chi tiết khai triển phôi tôn liên quan',
    childSlugs: [
      {
        slug: 'to-hop-3-hinh-chieu-buong-rang-va-chi-tiet-tay-gat',
        roleLabel: 'Chi tiết 1: 3 Hình Chiếu Buồng Rang & Tay Gạt',
      },
      {
        slug: 'khai-trien-phoi-ton-1600x1220-va-chan-135-do',
        roleLabel: 'Chi tiết 2: Khai Triển Phôi Tôn 1600x1220 & Chấn 135°',
      },
      {
        slug: 'khai-trien-mang-phoi-ngang-3500x1900',
        roleLabel: 'Chi tiết 3: Khai Triển Máng Phơi Ngang 3500x1900',
      },
      {
        slug: 'khai-trien-co-nap-lieu-cat-xieng-424-h800',
        roleLabel: 'Chi tiết 4: Khai Triển Cổ Nạp Cắt Xiên 45° H800',
      },
    ],
  },
  'to-hop-master-che-tao-may-rang-va-pheu-nap-khung-be': {
    parentSlug: 'to-hop-master-che-tao-may-rang-va-pheu-nap-khung-be',
    title: 'Tổ Hợp Chế Tạo Máy Rang, Phễu Nạp & Máy Trộn 1551',
    description: 'Nhóm bản vẽ chế tạo đồng bộ khung máy rang và máy trộn 1551mm',
    childSlugs: [
      {
        slug: 'tong-the-che-tao-may-tron-1551-va-truc-canh-dao',
        roleLabel: 'Cụm 1: Tổng Thể Chế Tạo Máy Trộn 1551mm & Trục Cánh Đảo',
      },
    ],
  },
  'to-hop-tong-the-he-thong-may-rang-vit-tai-va-thap-khoi': {
    parentSlug: 'to-hop-tong-the-he-thong-may-rang-vit-tai-va-thap-khoi',
    title: 'Tổ Hợp Tổng Thể Hệ Thống Máy Rang, Vít Tải & Tháp Khói',
    description: 'Bản vẽ toàn hệ thống cùng các cụm đĩa côn và cánh quạt ly tâm bóc tách',
    childSlugs: [
      {
        slug: 'cum-dia-con-gom-hat-d2066-va-ong-hut-day-bon',
        roleLabel: 'Chi tiết 1: Đĩa Côn Gom Hạt Ø2066 & Ống Hút Đáy',
      },
      {
        slug: 'chi-tiet-canh-guong-quat-hut-ly-tam',
        roleLabel: 'Chi tiết 2: Cánh Guồng Quạt Hút Ly Tâm Ø240',
      },
    ],
  },
  'to-hop-mat-bich-truoc-sau-va-nep-cong': {
    parentSlug: 'to-hop-mat-bich-truoc-sau-va-nep-cong',
    title: 'Tổ Hợp Cặp Mặt Bích Trước Sau (MR01/MR02) & Nẹp Cong',
    description: 'Bản vẽ đồng bộ cặp mặt bích đầu hồi và thanh cữ máng trượt cửa xả',
    childSlugs: [
      {
        slug: 'mat-bich-truoc-va-sau-may-rang',
        roleLabel: 'Chi tiết 1: Cặp Mặt Bích Trước & Sau (MR01 & MR02)',
      },
      {
        slug: 'thanh-cu-truot-cua-xa-mat-bich',
        roleLabel: 'Chi tiết 2: Thanh Cữ Máng Trượt Cửa Xả Bán Nguyệt',
      },
    ],
  },
  'cum-puly-va-mang-bich-day-bon-d450': {
    parentSlug: 'cum-puly-va-mang-bich-day-bon-d450',
    title: 'Cụm Buồng Trộn, Cơ Cấu 2 Trục Cánh Đảo & Puly Đáy Ø450',
    description: 'Nhóm bản vẽ đồng bộ cụm buồng trộn và cơ cấu 2 trục cánh đảo song song',
    childSlugs: [
      {
        slug: 'buong-tron-va-truc-canh-dao',
        roleLabel: 'Chi tiết 1: Buồng Trộn & Trục Cánh Đảo',
      },
      {
        slug: 'co-cau-2-truc-canh-dao-song-song',
        roleLabel: 'Chi tiết 2: Cơ Cấu 2 Trục Cánh Đảo Song Song',
      },
    ],
  },
  'so-do-bo-tri-mat-bang-5-may-rang-va-duong-ray-v': {
    parentSlug: 'so-do-bo-tri-mat-bang-5-may-rang-va-duong-ray-v',
    title: 'Mặt Bằng 5 Máy Rang, Đường Ray V & 6 Màng Nước Dập Bụi',
    description: 'Sơ đồ mặt bằng 5 máy rang liên kết cụm 6 màng nước dập bụi phía dưới',
    childSlugs: [
      {
        slug: 'he-thong-6-mang-nuoc-dap-bui-va-ong-khoi-thai',
        roleLabel: 'Phân hệ: Hệ Thống 6 Màng Nước Dập Bụi & Ống Khói Thải',
      },
    ],
  },
  'cum-vit-tai-dung-nap-lieu-tu-dong-h2400': {
    parentSlug: 'cum-vit-tai-dung-nap-lieu-tu-dong-h2400',
    title: 'Cụm Vít Tải Đứng H2400 & Mặt Cắt Bóc Tách Bích 10 Li',
    description: 'Bản vẽ tổng thể và mặt cắt bóc tách cụm vít tải đứng nạp liệu H2400',
    childSlugs: [
      {
        slug: 'chi-tiet-boc-tach-vit-tai-dung-va-mat-bich',
        roleLabel: 'Bóc tách: Mặt Cắt Vít Tải Đứng & 4 Mặt Bích 10 Li',
      },
    ],
  },
  'mang-gom-caramen-dai-hong-thuy': {
    parentSlug: 'mang-gom-caramen-dai-hong-thuy',
    title: 'Cụm Bản Vẽ Máng Hút Khí Caramen',
    description:
      'Tập hợp toàn bộ bản vẽ kỹ thuật máng gom khói Caramen, lò bắp nấu đường và sơ đồ mặt bằng bố trí dây chuyền',
    childSlugs: [
      {
        slug: 'mang-gom-caramen-dai-hong-thuy',
        roleLabel: 'Bản vẽ 1: Máng Gom Khói Caramen & Ống Khói (Đại Hồng Thủy)',
      },
      {
        slug: 'so-do-mat-bang-he-thong-rang',
        roleLabel: 'Bản vẽ 2: Sơ Đồ Mặt Bằng (3 Máy Rang & Máng Caramen)',
      },
      {
        slug: 'he-thong-hut-khoi-lo-bap-nau-duong',
        roleLabel: 'Bản vẽ 3: Hệ Thống Hút Khói Lò Bắp & Nấu Đường',
      },
      {
        slug: 'so-do-mat-bang-cafe-thu-thao',
        roleLabel: 'Bản vẽ 4: Sơ Đồ Mặt Bằng Xử Lý Khói (Cafe Thu Thảo - MR01)',
      },
      {
        slug: 'thap-xu-ly-khoi-hap-thu-xut-va-than-hoat-tinh',
        roleLabel: 'Bản vẽ 5: Tháp Xử Lý Khói Hấp Thụ Xút & Than Hoạt Tính',
      },
    ],
  },
};

export function getMasterDrawingGroup(slug: string): MasterDrawingGroup | null {
  if (MASTER_DRAWING_GROUPS[slug]) {
    return MASTER_DRAWING_GROUPS[slug];
  }
  for (const group of Object.values(MASTER_DRAWING_GROUPS)) {
    if (group.childSlugs.some((c) => c.slug === slug)) {
      return group;
    }
  }
  return null;
}
