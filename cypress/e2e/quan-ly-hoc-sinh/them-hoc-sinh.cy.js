describe('MODULE QUẢN LÝ HỌC SINH', () => {

  // Chạy trước MỖI kịch bản test
  beforeEach(() => {
    // 1. Tự động đăng nhập ngầm bằng hàm custom (Đảm bảo bạn đã thay 'admin' và mật khẩu thật trong database)
    cy.login('admin', '123456') 
    
    // 2. Đi thẳng tới trang Học Sinh 
    // SỬA LỖI: Vì dự án của bạn dùng mô hình MVC (chạy qua Index.php), 
    // nên đường dẫn đúng phải là gọi controller, KHÔNG phải truy cập trực tiếp file trong views!
    cy.visit('/Index.php?controller=student&action=index') 
  })

  it('Kịch bản 1: Mở form và báo lỗi khi bỏ trống trường bắt buộc', () => {
    // Bấm nút "Thêm học sinh"
    cy.contains('Thêm học sinh').click()

    // Bấm lưu luôn mà không điền form
    cy.get('button[type="submit"]').contains('Lưu học sinh').click()
    
    // Form có thuộc tính required của HTML5, nên URL sẽ không thay đổi (chưa post được)
    // Hoặc Cypress sẽ bắt lỗi validation. Ta check URL vẫn đang ở trang create
    cy.url().should('include', 'action=create')
  })

  it('Kịch bản 2: Thêm mới học sinh thành công', () => {
    // Mở lại form thêm mới
    cy.contains('Thêm học sinh').click()

    // Điền các trường bắt buộc
    cy.get('input[name="student_code"]').type('HS' + Date.now()) // Tạo mã ngẫu nhiên để không bị trùng
    cy.get('input[name="full_name"]').type('Nguyễn Văn A Cypress')
    cy.get('input[name="date_of_birth"]').type('2010-05-15')
    cy.get('select[name="gender"]').select('Male')
    
    // Chọn lớp (select option thứ 2 - index 1)
    cy.get('select[name="class_id"]').select(1)
    
    // Điền thông tin phụ huynh (không bắt buộc)
    cy.get('input[name="parent_name"]').type('Nguyễn Phụ Huynh')
    cy.get('input[name="parent_phone"]').type('0987654321')

    // Bấm Lưu
    cy.get('button[type="submit"]').contains('Lưu học sinh').click()

    // Chuyển về trang danh sách và có thông báo thành công (tuỳ code bạn có hay không)
    // Nhưng chắc chắn trong danh sách phải xuất hiện tên học sinh vừa thêm
    cy.url().should('not.include', 'action=create')
    cy.contains('Nguyễn Văn A Cypress').should('be.visible')
  })

})
