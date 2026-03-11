import { Button, Form, Input, Modal, Select, Space, Table, InputNumber, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useState } from 'react';
import {
  ExamStructure,
  Difficulty,
  KnowledgeBlock,
  Subject,
  Question,
  Exam,
} from '@/types';

const difficultyOptions: Difficulty[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

const ExamsPage: React.FC = () => {
  const {
    examStructures,
    setExamStructures,
    exams,
    setExams,
    questions,
    subjects,
    knowledgeBlocks,
  } = useModel('store');

  const [editing, setEditing] = useState<ExamStructure | null>(null);

  const handleStructureSubmit = (values: any) => {
    const data: ExamStructure = {
      id: editing && editing.id ? editing.id : examStructures.length ? Math.max(...examStructures.map(e => e.id)) + 1 : 1,
      name: values.name,
      subjectId: values.subjectId,
      requirements: values.requirements || [],
    };
    if (editing && editing.id) {
      setExamStructures(
        examStructures.map(e => (e.id === data.id ? data : e))
      );
    } else {
      setExamStructures([...examStructures, data]);
    }
    setEditing(null);
  };

  const generateExam = (structure: ExamStructure) => {
    const pool = questions.filter(q => q.subjectId === structure.subjectId);
    const selected: Question[] = [];
    for (const req of structure.requirements) {
      const candidates = pool.filter(
        q => q.difficulty === req.difficulty && q.knowledgeBlockId === req.knowledgeBlockId
      );
      if (candidates.length < req.quantity) {
        message.error(
          `Không đủ câu hỏi: môn ${
            subjects.find(s => s.id === structure.subjectId)?.name
          }, độ khó ${req.difficulty}, khối ${
            knowledgeBlocks.find(k => k.id === req.knowledgeBlockId)?.name
          }`
        );
        return;
      }
      // random pick
      const picked: Question[] = [];
      const poolCopy = [...candidates];
      for (let i = 0; i < req.quantity; i++) {
        const idx = Math.floor(Math.random() * poolCopy.length);
        picked.push(poolCopy.splice(idx, 1)[0]);
      }
      selected.push(...picked);
    }
    const exam: Exam = {
      id: exams.length ? Math.max(...exams.map(e => e.id)) + 1 : 1,
      structureId: structure.id,
      questions: selected,
      createdAt: new Date().toISOString(),
    };
    setExams([...exams, exam]);
    message.success('Đã tạo đề thi');
  };

  const structureColumns: ColumnsType<ExamStructure> = [
    { title: 'Tên cấu trúc', dataIndex: 'name' },
    {
      title: 'Môn học',
      render: (_, r) => subjects.find(s => s.id === r.subjectId)?.name || '-',
    },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <>
          <Button type="link" onClick={() => setEditing(r)}>
            Sửa
          </Button>
          <Button type="link" onClick={() => generateExam(r)}>
            Tạo đề
          </Button>
        </>
      ),
    },
  ];

  const examColumns: ColumnsType<Exam> = [
    { title: 'ID', dataIndex: 'id' },
    {
      title: 'Cấu trúc',
      render: (_, r) =>
        examStructures.find(e => e.id === r.structureId)?.name || '-',
    },
    { title: 'Số câu', render: (_, r) => r.questions.length },
    { title: 'Ngày tạo', dataIndex: 'createdAt' },
  ];

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setEditing({ id: 0, name: '', subjectId: 0, requirements: [] })}>
          Thêm cấu trúc đề
        </Button>
      </Space>
      <Table
        rowKey="id"
        columns={structureColumns}
        dataSource={examStructures}
        pagination={{ pageSize: 5 }}
      />
      {editing && (
        <StructureForm
          open
          initialValues={editing.id ? editing : undefined}
          subjects={subjects}
          knowledgeBlocks={knowledgeBlocks}
          onCancel={() => setEditing(null)}
          onSubmit={handleStructureSubmit}
        />
      )}
      <hr style={{ margin: '24px 0' }} />
      <h3>Đề thi đã tạo</h3>
      <Table rowKey="id" columns={examColumns} dataSource={exams} pagination={{ pageSize: 5 }} />
    </>
  );
};

// form for structure
// removed duplicate imports; Form and Modal already imported above
import { Space as AntSpace } from 'antd';

interface StructureFormProps {
  open: boolean;
  initialValues?: ExamStructure;
  subjects: Subject[];
  knowledgeBlocks: KnowledgeBlock[];
  onCancel: () => void;
  onSubmit: (values: any) => void;
}

const StructureForm: React.FC<StructureFormProps> = ({
  open,
  initialValues,
  subjects,
  knowledgeBlocks,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm();
  return (
    <Modal
      title={initialValues ? 'Sửa cấu trúc đề' : 'Thêm cấu trúc đề'}
      visible={open}
      width={700}
      onCancel={onCancel}
      onOk={() => {
        form
          .validateFields()
          .then(values => {
            onSubmit(values);
            form.resetFields();
          })
          .catch(() => {});
      }}
    >
      <Form form={form} initialValues={initialValues} layout="vertical">
        <Form.Item
          name="name"
          label="Tên cấu trúc"
          rules={[{ required: true, message: 'Nhập tên cấu trúc' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="subjectId"
          label="Môn học"
          rules={[{ required: true, message: 'Chọn môn học' }]}
        >
          <Select options={subjects.map(s => ({ label: s.name, value: s.id }))} />
        </Form.Item>
        <Form.List name="requirements">
          {(fields, { add, remove }) => (
            <>
              {fields.map(field => (
                <AntSpace key={field.key} align="baseline" style={{ display: 'flex', marginBottom: 8 }}>
                  <Form.Item
                    {...field}
                    name={[field.name, 'difficulty']}
                    fieldKey={[field.fieldKey as React.Key, 'difficulty']}
                    rules={[{ required: true }]}
                  >
                    <Select
                      placeholder="Độ khó"
                      options={difficultyOptions.map(d => ({ label: d, value: d }))}
                      style={{ width: 120 }}
                    />
                  </Form.Item>
                  <Form.Item
                    {...field}
                    name={[field.name, 'knowledgeBlockId']}
                    fieldKey={[field.fieldKey as React.Key, 'knowledgeBlockId']}
                    rules={[{ required: true }]}
                  >
                    <Select
                      placeholder="Khối kiến thức"
                      options={knowledgeBlocks.map(k => ({ label: k.name, value: k.id }))}
                      style={{ width: 160 }}
                    />
                  </Form.Item>
                  <Form.Item
                    {...field}
                    name={[field.name, 'quantity']}
                    fieldKey={[field.fieldKey as React.Key, 'quantity']}
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={1} placeholder="Số lượng" />
                  </Form.Item>
                  <Button type="link" onClick={() => remove(field.name)}>
                    Xóa
                  </Button>
                </AntSpace>
              ))}
              <Form.Item>
                <Button type="dashed" onClick={() => add()} block>
                  Thêm yêu cầu
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form>
    </Modal>
  );
};

export default ExamsPage;
