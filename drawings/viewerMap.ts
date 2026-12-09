/**
 * Bản đồ slug bản vẽ -> nguồn dữ liệu vector JSON (dùng chung 1 file /cad-viewer.html)
 * hoặc đường dẫn HTML chuyên biệt (ví dụ viewer ảnh PNG).
 */
export const DRAWING_DATA_MAP: Record<string, string> = {
  'rang': '/drawings/rang_vector_data.json',
  'so-do-dau-noi-truc-tiep': '/drawings/so_do_dau_noi_truc_tiep_vector.json',
  'chi-tiet-than-bon-va-san-tung-nuoc': '/drawings/chi_tiet_than_bon_va_san_tung_nuoc_vector.json',
  'so-do-dau-noi-song-song': '/drawings/so_do_dau_noi_song_song_vector.json',
  'than-bon-xu-ly-khoi-a-kuong': '/drawings/than_bon_xu_ly_khoi_a_kuong_vector.json',
  'mang-gom-caramen-dai-hong-thuy': '/drawings/mang_gom_caramen_dai_hong_thuy_vector.json',
  'so-do-mat-bang-he-thong-rang': '/drawings/so_do_mat_bang_he_thong_rang_vector.json',
  'so-do-mat-bang-cafe-thu-thao': '/drawings/so_do_mat_bang_cafe_thu_thao_vector.json',
  'he-thong-hut-khoi-lo-bap-nau-duong': '/drawings/he_thong_hut_khoi_lo_bap_nau_duong_vector.json',
  'thap-xu-ly-khoi-4m-va-xilon-bui': '/drawings/thap_xu_ly_khoi_4m_va_xilon_bui_vector.json',
  'thap-xu-ly-khoi-d1500-va-san-nan-200': '/drawings/thap_xu_ly_khoi_d1500_va_san_nan_200_vector.json',
  'cum-pheu-nap-va-mang-tron-u-doi': '/drawings/cum_pheu_nap_va_mang_tron_u_doi_vector.json',
  'buong-tron-va-truc-canh-dao': '/drawings/buong_tron_va_truc_canh_dao_vector.json',
  'co-cau-2-truc-canh-dao-song-song': '/drawings/co_cau_2_truc_canh_dao_song_song_vector.json',
  'mang-thoat-lieu-day-vat': '/drawings/mang_thoat_lieu_day_vat_vector.json',
  'pheu-xa-chia-2-nga': '/drawings/pheu_xa_chia_2_nga_vector.json',
  'mat-bich-truoc-va-sau-may-rang': '/drawings/mat_bich_truoc_sau_vector.json',
  'kich-thuoc-be-do-va-mat-bich-16li': '/drawings/kich_thuoc_be_do_16li_vector.json',
  'tong-the-3-hinh-chieu-cum-may-rang': '/drawings/tong_the_3_hinh_chieu_cum_may_rang_vector.json',
  'thanh-cu-truot-cua-xa-mat-bich': '/drawings/thanh_cu_truot_cua_xa_mat_bich_vector.json',
  'hinh-chieu-canh-buong-rang': '/drawings/hinh_chieu_canh_buong_rang_vector.json',
  'cum-truyen-dong-puly-dai-dinh': '/drawings/cum_puly_truyen_dong_dinh_vector.json',
  'cum-pheu-nap-con-va-co-chuyen-vuong-tron': '/drawings/cum_pheu_nap_con_va_co_chuyen_vuong_tron_vector.json',
  'chi-tiet-khai-trien-pheu-con-chuyen-tiep': '/drawings/chi_tiet_khai_trien_pheu_con_chuyen_tiep_vector.json',
  'khung-be-hop-3-khoang-va-mat-bich-360': '/drawings/khung_be_hop_3_khoang_mat_bich_360_vector.json',
  'cum-vit-tai-dung-nap-lieu-tu-dong-h2400': '/drawings/cum_vit_tai_dung_nap_lieu_h2400_vector.json',
  'bon-chua-va-lam-nguoi-ca-phe-d900': '/drawings/bon_chua_ca_phe_d900_vector.json',
  'can-gat-khoa-va-chot-keo-tay-cua-xa': '/drawings/can_gat_khoa_chot_keo_cua_xa_vector.json',
  'chi-tiet-boc-tach-vit-tai-dung-va-mat-bich': '/drawings/chi_tiet_boc_tach_vit_tai_dung_vector.json',
  'chi-tiet-mang-nap-day-va-khai-trien-phoi-ton': '/drawings/chi_tiet_mang_nap_day_khai_trien_vector.json',
  'cum-canh-dao-day-cong-va-nan-giang': '/drawings/cum_canh_dao_day_cong_vector.json',
  'xilon-loc-bui-d1000-va-thung-chua-bui': '/drawings/xilon_loc_bui_d1000_vector.json',
  'to-hop-mat-bich-truoc-sau-va-nep-cong': '/drawings/to_hop_mat_bich_truoc_sau_vector.json',
  'so-do-bo-tri-he-thong': '/drawings/so_do_bo_tri_he_thong_vector.json',
  'may-rang-120kg-than-da': '/drawings/may_rang_120kg_than_da_vector.json',
  'co-cau-ty-rut-lo-xo-pheu-nap-h453': '/drawings/co_cau_ty_rut_lo_xo_pheu_nap_h453_vector.json',
  'to-hop-mat-bich-d1500-va-vo-boc-1580': '/drawings/to_hop_mat_bich_d1500_va_vo_boc_1580_vector.json',
  'mang-phoi-inox-201-day-2li': '/drawings/mang_phoi_inox_201_day_2li_vector.json',
  'mat-bich-va-vo-boc-anh-tam': '/drawings/mat_bich_va_vo_boc_anh_tam_vector.json',
  'khai-trien-mang-phoi-ngang-3500x1900': '/drawings/khai_trien_mang_phoi_ngang_3500x1900_vector.json',
  'ma-tran-5-bo-mat-bich-va-vo-boc-may-rang': '/drawings/ma_tran_5_bo_mat_bich_va_vo_boc_may_rang_vector.json',
  'khai-trien-co-nap-lieu-cat-xieng-424-h800': '/drawings/khai_trien_co_nap_lieu_cat_xieng_424_h800_vector.json',
  'khai-trien-phoi-ton-1600x1220-va-chan-135-do': '/drawings/khai_trien_phoi_ton_1600x1220_va_chan_135_do_vector.json',
  'to-hop-3-hinh-chieu-buong-rang-va-chi-tiet-tay-gat': '/drawings/to_hop_3_hinh_chieu_buong_rang_va_chi_tiet_tay_gat_vector.json',
  'tong-the-che-tao-may-tron-1551-va-truc-canh-dao': '/drawings/tong_the_che_tao_may_tron_1551_va_truc_canh_dao_vector.json',
  'to-hop-master-che-tao-may-rang-va-pheu-nap-khung-be': '/drawings/to_hop_master_che_tao_may_rang_va_pheu_nap_khung_be_vector.json',
  'to-hop-4-cum-pheu-nap-con-va-co-chuyen-vuong-tron': '/drawings/to_hop_4_cum_pheu_nap_con_va_co_chuyen_vuong_tron_vector.json',
  'to-hop-xilon-loc-bui-va-quat-hut-khai-trien': '/drawings/to_hop_xilon_loc_bui_va_quat_hut_khai_trien_vector.json',
  'to-hop-bon-dao-tron-dung-d900-va-quat-sen': '/drawings/to_hop_bon_dao_tron_dung_d900_va_quat_sen_vector.json',
  'to-hop-tong-the-may-rang-mat-bich-vom-va-xilon': '/drawings/to_hop_tong_the_may_rang_mat_bich_vom_va_xilon_vector.json',
  'to-hop-3-hinh-chieu-buong-trong-va-khung-be-chan-1253': '/drawings/to_hop_3_hinh_chieu_buong_trong_va_khung_be_chan_1253_vector.json',
  'chi-tiet-canh-guong-quat-hut-ly-tam': '/drawings/chi_tiet_canh_guong_quat_hut_ly_tam_vector.json',
  'to-hop-che-tao-khung-be-4-chan-va-buong-rang-d1100': '/drawings/to_hop_che_tao_khung_be_4_chan_va_buong_rang_d1100_vector.json',
  'chi-tiet-can-gat-uon-chu-l': '/drawings/chi_tiet_can_gat_uon_chu_l_vector.json',
  'to-hop-tong-the-he-thong-may-rang-vit-tai-va-thap-khoi': '/drawings/to_hop_tong_the_he_thong_may_rang_vit_tai_va_thap_khoi_vector.json',
  'to-hop-master-3-tang-may-rang-cao-dai-nguyen-va-day-chuyen-vsattp': '/drawings/to_hop_master_3_tang_may_rang_cao_dai_nguyen_va_day_chuyen_vsattp_vector.json',
  'chi-tiet-che-tao-may-rang-cao-dai-nguyen-anh-hue': '/drawings/chi_tiet_che_tao_may_rang_cao_dai_nguyen_anh_hue_vector.json',
  'so-do-day-chuyen-rang-xay-1-chieu-chuan-vsattp': '/drawings/so_do_day_chuyen_rang_xay_1_chieu_chuan_vsattp_vector.json',
  'cum-may-rang-hoan-chinh-va-truyen-dong-d1100': '/drawings/cum_may_rang_hoan_chinh_va_truyen_dong_d1100_vector.json',
  'to-hop-master-ma-tran-mat-bich-vom-va-buong-rang': '/drawings/to_hop_master_ma_tran_mat_bich_vom_va_buong_rang_vector.json',
  'cum-trong-rang-d1100-va-vanh-bich-vong-chia': '/drawings/cum_trong_rang_d1100_va_vanh_bich_vong_chia_vector.json',
  'so-do-bo-tri-mat-bang-5-may-rang-va-duong-ray-v': '/drawings/so_do_bo_tri_mat_bang_5_may_rang_va_duong_ray_v_vector.json',
  'cum-mang-phoi-inox-201-day-2li-va-mat-bich-anh-tam': '/drawings/cum_mang_phoi_inox_201_day_2li_va_mat_bich_anh_tam_vector.json',
  'thap-xu-ly-khoi-hap-thu-xut-va-than-hoat-tinh': '/drawings/thap_xu_ly_khoi_hap_thu_xut_va_than_hoat_tinh_vector.json',
  'cum-san-tung-nuoc-va-xilon-tach-am-bui': '/drawings/cum_san_tung_nuoc_va_xilon_tach_am_bui_vector.json',
  'cum-bau-gom-khoi-va-quat-hut-7-5hp-3-may-rang': '/drawings/cum_bau_gom_khoi_va_quat_hut_7_5hp_3_may_rang_vector.json',
  'cum-ong-khoi-cao-7-5m-chong-set-va-3-ham-than': '/drawings/cum_ong_khoi_cao_7_5m_chong_set_va_3_ham_than_vector.json',
  'chi-tiet-may-rang-120kg-anh-thao': '/drawings/chi_tiet_may_rang_120kg_anh_thao_vector.json',
  'chi-tiet-may-rang-120kg-anh-tam': '/drawings/chi_tiet_may_rang_120kg_anh_tam_vector.json',
  'chi-tiet-may-rang-60kg-tieu-chuan': '/drawings/chi_tiet_may_rang_60kg_tieu_chuan_vector.json',
  'chi-tiet-may-rang-120kg-tieu-chuan': '/drawings/chi_tiet_may_rang_120kg_tieu_chuan_vector.json',
  'chi-tiet-bich-tam-va-truc-phay-4-ranh': '/drawings/chi_tiet_bich_tam_va_truc_phay_4_ranh_vector.json',
  'chi-tiet-mat-bich-vom-phoi-tam-6-20li': '/drawings/chi_tiet_mat_bich_vom_phoi_tam_6_20li_vector.json',
  'so-do-mat-bang-ham-loc-nuoc-thai-va-ham-cat': '/drawings/so_do_mat_bang_ham_loc_nuoc_thai_va_ham_cat_vector.json',
  'he-thong-mang-gom-khoi-va-xilon-bui-ngoc-phong': '/drawings/he_thong_mang_gom_khoi_va_xilon_bui_ngoc_phong_vector.json',
  'be-may-4-chan-va-cap-mat-bich-vanh-tron-minh-an': '/drawings/be_may_4_chan_va_cap_mat_bich_vanh_tron_minh_an_vector.json',
  'he-thong-6-mang-nuoc-dap-bui-va-ong-khoi-thai': '/drawings/he_thong_6_mang_nuoc_dap_bui_va_ong_khoi_thai_vector.json',
  'thap-xu-ly-khoi-a-kuong-luoi-tach-am-d2000': '/drawings/thap_xu_ly_khoi_a_kuong_luoi_tach_am_d2000_vector.json',
  'cum-dia-con-gom-hat-d2066-va-ong-hut-day-bon': '/drawings/cum_dia_con_gom_hat_d2066_va_ong_hut_day_bon_vector.json',
  'chi-tiet-cua-va-ban-le-khoa-400mm': '/drawings/chi_tiet_cua_va_ban_le_khoa_400mm_vector.json',
  'chi-tiet-cot-dam-thep-ket-cau-9m': '/drawings/chi_tiet_cot_dam_thep_ket_cau_9m_vector.json',
  'cum-puly-va-mang-bich-day-bon-d450': '/drawings/cum_puly_va_mang_bich_day_bon_d450_vector.json',
  'cum-may-rang-120kg-than-da-ban-sao-xa': '/drawings/cum_may_rang_120kg_than_da_ban_sao_xa_vector.json',
};

const DEFAULT_VECTOR_DATA = '/drawings/rang_vector_data.json';

export function getDrawingViewerUrl(slug: string, title?: string): string {
  const target = DRAWING_DATA_MAP[slug];
  if (target && target.endsWith('.html')) {
    return target;
  }
  const dataUrl = target || DEFAULT_VECTOR_DATA;
  const params = new URLSearchParams({ data: dataUrl });
  if (title) {
    params.set('title', title);
  }
  return `/cad-viewer.html?${params.toString()}`;
}
