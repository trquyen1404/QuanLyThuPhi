describe('MODULE 2: TÌM KIẾM HỌC SINH', () => {

  beforeEach(() => {
    // Đăng nhập ngầm trước mỗi test case
    cy.login('admin', '123456')
    // Đi tới trang danh sách học sinh
    cy.visit('/Index.php?controller=student&action=index')
  })

  it('TC01: Tìm kiếm học sinh theo Mã HS', () => {
    // Giả sử có mã học sinh 'HS001' trong DB của bạn
    cy.get('input[name="search"]').type('HS001')
    
    // Bấm nút Tìm kiếm (nút submit của form)
    cy.get('form').find('button[type="submit"]').click()

    // Bảng danh sách phải chứa mã HS001
    cy.get('table').should('contain', 'HS001')
  })

  it('TC02: Lọc học sinh theo Lớp', () => {
    // Chọn option có giá trị '1' (hoặc bạn có thể dùng chứa text 'Lớp 10A1')
    // Nếu bạn có lớp nào cụ thể, hãy đổi tên 'Lớp 10A1' thành tên thật. Ở đây ta chọn index=1
    cy.get('select[name="class_id"]').select(1)
    
    // Bấm Tìm kiếm
    cy.get('form').find('button[type="submit"]').click()

    // Bảng phải hiện ra (không văng lỗi)
    cy.get('table').should('be.visible')
  })

  it('TC03: Báo lỗi / Thông báo khi không tìm thấy', () => {
    // Gõ một cái tên chắc chắn không tồn tại
    cy.get('input[name="search"]').type('NguyenVanXKhongTonTai')
    cy.get('form').find('button[type="submit"]').click()

    // Phải hiển thị dòng thông báo không tìm thấy học sinh
    cy.get('.alert-info').should('contain', 'Không tìm thấy học sinh nào')
  })

})
