import { Button, Input, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useMemo, useState } from 'react';
import { KnowledgeBlock } from '@/types';

const KnowledgeBlocksPage: React.FC = () => {
  const { knowledgeBlocks, setKnowledgeBlocks } = useModel('store');
  const [editing, setEditing] = useState<KnowledgeBlock | null>(null);
  const [keyword, setKeyword] = useState('');

  const filtered = useMemo(() => {
    return knowledgeBlocks.filter(k =>
      k.name.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [knowledgeBlocks, keyword]);

  const columns: ColumnsType<KnowledgeBlock> = [
    {
      title: 'Tên khối kiến thức',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Button type="link" onClick={() => setEditing(r)}>
          Sửa
        </Button>
      ),
    },
  ];

  const handleSubmit = (values: { name: string }) => {
    if (editing) {
      setKnowledgeBlocks(
        knowledgeBlocks.map(k =>
          k.id === editing.id ? { ...k, name: values.name } : k
        )
      );
    } else {
      const nextId = knowledgeBlocks.length
        ? Math.max(...knowledgeBlocks.map(k => k.id)) + 1
        : 1;
      setKnowledgeBlocks([...knowledgeBlocks, { id: nextId, name: values.name }]);
    }
    setEditing(null);
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Tìm khối kiến thức"
          allowClear
          onChange={e => setKeyword(e.target.value)}
          style={{ width: 220 }}
        />
        <Button type="primary" onClick={() => setEditing({ id: 0, name: '' })}>
          Thêm mới
        </Button>
      </Space>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 5 }}
      />
      {editing && (
        <KnowledgeBlockForm
          open
          initialValues={editing.id ? editing : undefined}
          onCancel={() => setEditing(null)}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
};

// simple modal form
import { Form, Modal } from 'antd';

interface KBFormProps {
  open: boolean;
  initialValues?: KnowledgeBlock;
  onCancel: () => void;
  onSubmit: (values: { name: string }) => void;
}

const KnowledgeBlockForm: React.FC<KBFormProps> = ({ open, initialValues, onCancel, onSubmit }) => {
  const [form] = Form.useForm();
  return (
    <Modal
      title={initialValues ? 'Sửa khối kiến thức' : 'Thêm khối kiến thức'}
      visible={open}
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
          label="Tên"
          rules={[{ required: true, message: 'Vui lòng nhập tên khối kiến thức' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default KnowledgeBlocksPage;
