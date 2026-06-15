describe('MODULE 3: QUẢN LÝ LỚP HỌC', () => {

  beforeEach(() => {
    cy.login('admin', '123456')
    cy.visit('/Index.php?controller=class&action=index')
  })

  it('TC01: Danh sách lớp học tải thành công', () => {
    cy.get('h5').should('be.visible')
    cy.get('table').should('be.visible')
  })

  it('TC02: Form Thêm lớp học mới báo lỗi nếu để trống', () => {
    cy.contains('Thêm lớp').click()
    cy.get('button[type="submit"]').click()
    cy.url().should('include', 'action=create') // Không được phép submit
  })

  it('TC03: Thêm lớp học mới thành công', () => {
    cy.contains('Thêm lớp').click()
    cy.get('input[name="class_name"]').type('Lớp Test Cypress ' + Date.now().toString().slice(-4))
    
    // Giả sử có trường chọn khối (grade_level)
    cy.get('select[name="grade_level"]').then($select => {
      if ($select.length > 0) {
        cy.wrap($select).select(1)
      }
    })

    cy.get('button[type="submit"]').click()
    cy.url().should('not.include', 'action=create')
  })

})
