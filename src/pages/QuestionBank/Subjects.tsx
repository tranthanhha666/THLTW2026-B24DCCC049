import { Button, Input, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useMemo, useState } from 'react';
import { Subject } from '@/types';

const SubjectsPage: React.FC = () => {
  const { subjects, setSubjects } = useModel('store');
  const [editing, setEditing] = useState<Subject | null>(null);
  const [keyword, setKeyword] = useState('');

  const filtered = useMemo(() => {
    return subjects.filter(s =>
      s.name.toLowerCase().includes(keyword.toLowerCase()) ||
      s.code.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [subjects, keyword]);

  const columns: ColumnsType<Subject> = [
    { title: 'Mã môn', dataIndex: 'code' },
    { title: 'Tên môn', dataIndex: 'name' },
    { title: 'Số tín chỉ', dataIndex: 'credits', sorter: (a, b) => a.credits - b.credits },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Button type="link" onClick={() => setEditing(r)}>
          Sửa
        </Button>
      ),
    },
  ];

  const handleSubmit = (values: { code: string; name: string; credits: number }) => {
    if (editing) {
      setSubjects(
        subjects.map(s => (s.id === editing.id ? { ...s, ...values } : s))
      );
    } else {
      const nextId = subjects.length ? Math.max(...subjects.map(s => s.id)) + 1 : 1;
      setSubjects([...subjects, { id: nextId, ...values }]);
    }
    setEditing(null);
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Tìm môn học"
          allowClear
          onChange={e => setKeyword(e.target.value)}
          style={{ width: 220 }}
        />
        <Button type="primary" onClick={() => setEditing({ id: 0, code: '', name: '', credits: 0 })}>
          Thêm mới
        </Button>
      </Space>
      <Table rowKey="id" columns={columns} dataSource={filtered} pagination={{ pageSize: 5 }} />
      {editing && (
        <SubjectForm
          open
          initialValues={editing.id ? editing : undefined}
          onCancel={() => setEditing(null)}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
};

// form
import { Form, Modal, InputNumber } from 'antd';

interface SubjectFormProps {
  open: boolean;
  initialValues?: Subject;
  onCancel: () => void;
  onSubmit: (values: { code: string; name: string; credits: number }) => void;
}

const SubjectForm: React.FC<SubjectFormProps> = ({ open, initialValues, onCancel, onSubmit }) => {
  const [form] = Form.useForm();
  return (
    <Modal
      title={initialValues ? 'Sửa môn học' : 'Thêm môn học'}
      visible={open}
      onCancel={onCancel}
      onOk={() => {
        form.validateFields().then(values => {
          onSubmit(values as any);
          form.resetFields();
        });
      }}
    >
      <Form form={form} initialValues={initialValues} layout="vertical">
        <Form.Item
          name="code"
          label="Mã môn"
          rules={[{ required: true, message: 'Vui lòng nhập mã môn' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="name"
          label="Tên môn"
          rules={[{ required: true, message: 'Vui lòng nhập tên môn' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="credits"
          label="Số tín chỉ"
          rules={[{ required: true, message: 'Vui lòng nhập số tín chỉ' }]}
        >
          <InputNumber min={0} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SubjectsPage;
