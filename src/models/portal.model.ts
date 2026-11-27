export interface RegistrasiPortalRequest {
  portal_id: string;
  sekolah_id: string;
  tipe: string;
  registrasi_anggota: { nim: string }[] | null;
}
