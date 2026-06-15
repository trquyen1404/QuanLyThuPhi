describe('KIỂM THỬ TỰ ĐỘNG DỰ ÁN QUẢN LÝ THU PHÍ', () => {

  // Trước khi chạy mỗi kịch bản, truy cập vào trang web của dự án
  beforeEach(() => {
    cy.visit('http://localhost:8080/QuanLyThuPhi/Index.php')
  })

  it('Kịch bản 1: Truy cập trang chủ thành công', () => {
    // Kiểm tra trang web đã tải lên thành công (có thẻ body)
    cy.get('body').should('be.visible')
    
    // GỢI Ý: Bạn có thể đổi 'body' thành thẻ chứa tiêu đề của dự án
    // Ví dụ: cy.get('title').should('contain', 'Quản Lý Thu Phí') 
    // hoặc cy.get('h1').should('be.visible')
  })

  it('Kịch bản 2: (Mẫu) Test chức năng đăng nhập', () => {
    // Giả sử trang Index.php của bạn là trang đăng nhập, bạn có thể bắt các thẻ input:
    // cy.get('input[name="username"]').type('admin')
    // cy.get('input[name="password"]').type('123456')
    // cy.get('button').contains('Đăng nhập').click()
    
    // Kiểm tra sau khi đăng nhập thành công
    // cy.url().should('include', '/home.php')
    
    cy.log('Đây là kịch bản mẫu, hãy mở Element trên trình duyệt để lấy đúng tên class/id nhé!')
  })

})