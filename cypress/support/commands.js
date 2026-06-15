// ***********************************************
// Custom Commands cho dự án Quản Lý Thu Phí
// ***********************************************

Cypress.Commands.add('login', (username, password) => {
  // cy.session giúp LƯU LẠI trạng thái đăng nhập (Cookie/Session).
  // Các file test chạy sau sẽ không cần gõ lại tài khoản/mật khẩu nữa!
  cy.session([username, password], () => {
    // Truy cập vào trang đăng nhập (đã kết hợp với baseUrl)
    cy.visit('/Index.php')
    
    // BẠN CẦN SỬA LẠI TÊN (NAME hoặc ID) CỦA Ô INPUT CHO ĐÚNG VỚI CODE PHP:
    cy.get('input[name="username"]').type(username) 
    cy.get('input[name="password"]').type(password)
    
    // BẠN CẦN SỬA LẠI NÚT BẤM CHO ĐÚNG:
    cy.get('button[type="submit"]').click() 

    // Đợi trang tải xong sau khi đăng nhập, đảm bảo không bị lỗi
    // (Bỏ comment dòng dưới và sửa lại '/home.php' thành url thực tế)
    // cy.url().should('not.include', 'Index.php') 
  }, {
    cacheAcrossSpecs: true // Tái sử dụng phiên đăng nhập qua lại giữa các file test khác nhau
  })
})