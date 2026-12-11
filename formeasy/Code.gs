/*
 * Backend cho form liên hệ trên tongbaody.github.io, dùng thư viện FormEasy (MIT):
 * https://github.com/basharath/FormEasy
 *
 * Cách cài (làm một lần, trên tài khoản Google của bạn):
 * 1. Tạo một Google Sheet trống (dữ liệu form sẽ lưu ở đây).
 * 2. Trong Sheet: Extensions > Apps Script.
 * 3. Ở cột trái, bấm + cạnh "Libraries", dán Script ID của FormEasy:
 *      1CAyzGbXdwMlko81SbJAjRp7ewxhyGKhDipDK4v8ZvlpYqrMAAzbFNccL
 *    rồi Add (giữ tên FormEasy).
 * 4. Dán đoạn code dưới đây vào Code.gs và lưu.
 * 5. Deploy > New deployment > Web app; Execute as: Me; Who has access: Anyone > Deploy.
 * 6. Chép URL Web app (dạng https://script.google.com/macros/s/.../exec)
 *    và dán vào biến FORM_URL trong index.html.
 */
function doPost(req) {
  FormEasy.setEmail('baody613@gmail.com'); // nhận email báo khi có lời nhắn mới
  FormEasy.setSubject('Lời nhắn mới từ portfolio');
  FormEasy.setFields('name', 'email', 'message');
  return FormEasy.action(req);
}
