<?php
use MVC\Controller;

class ClassController extends Controller
{
    private $classModel;

    public function __construct()
    {
        parent::__construct();
        require_once MODELS . 'ClassModel.php';
        $this->classModel = new ClassModel();
    }

    /** GET /api/classes */
    public function index()
    {
        $this->auth(['Admin', 'Accountant', 'Teacher']);
        $classes = $this->classModel->getAll();
        $this->send(200, true, 'Thành công', ['classes' => $classes]);
    }

    /** GET /api/classes/create */
    public function create()
    {
        $this->auth(['Admin']);
        require_once MODELS . 'User.php';
        $userModel = new User();
        $teachers  = $userModel->getTeachers();
        $this->send(200, true, 'Thành công', ['teachers' => $teachers]);
    }

    /** POST /api/classes */
    public function store()
    {
        $this->auth(['Admin']);
        $input = $this->request->all();

        $class_name = clean_input($input['class_name'] ?? '');
        $teacher_id = $input['teacher_id'] ?? null;
        $grade      = clean_input($input['grade'] ?? '');

        if (empty($class_name)) {
            $this->send(400, false, 'Vui lòng nhập tên lớp!');
        }

        $result = $this->classModel->create($class_name, $teacher_id, $grade);
        if ($result['success']) {
            $this->send(200, true, 'Thêm lớp thành công!');
        } else {
            $this->send(500, false, $result['message']);
        }
    }

    /** GET /api/classes/:id/edit */
    public function edit($params)
    {
        $this->auth(['Admin']);
        $id    = $params['id'] ?? 0;
        $class = $this->classModel->getById($id);

        if (!$class) {
            $this->send(404, false, 'Không tìm thấy lớp!');
        }

        require_once MODELS . 'User.php';
        $userModel = new User();
        $teachers  = $userModel->getTeachers();

        $this->send(200, true, 'Thành công', [
            'class'    => $class,
            'teachers' => $teachers
        ]);
    }

    /** PUT /api/classes/:id */
    public function update($params)
    {
        $this->auth(['Admin']);
        $input  = $this->request->all();
        $id     = $params['id'] ?? 0;

        $class_name = clean_input($input['class_name'] ?? '');
        $teacher_id = $input['teacher_id'] ?? null;
        $grade      = clean_input($input['grade'] ?? '');

        if (empty($class_name)) {
            $this->send(400, false, 'Vui lòng nhập tên lớp!');
        }

        $result = $this->classModel->update($id, $class_name, $teacher_id, $grade);
        if ($result['success']) {
            $this->send(200, true, 'Cập nhật lớp thành công!');
        } else {
            $this->send(500, false, $result['message']);
        }
    }

    /** DELETE /api/classes/:id */
    public function delete($params)
    {
        $this->auth(['Admin']);
        $id     = $params['id'] ?? 0;
        $result = $this->classModel->delete($id);

        if ($result['success']) {
            $this->send(200, true, 'Xóa lớp thành công!');
        } else {
            $this->send(500, false, $result['message']);
        }
    }
}
