import { Button, Input, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useMemo, useState } from 'react';
import { Question, Subject, KnowledgeBlock, Difficulty } from '@/types';

const difficultyOptions: Difficulty[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

const QuestionsPage: React.FC = () => {
  const { questions, setQuestions, subjects, knowledgeBlocks } = useModel('store');
  const [editing, setEditing] = useState<Question | null>(null);

  const [keyword, setKeyword] = useState('');
  const [filterSubject, setFilterSubject] = useState<number | undefined>();
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | undefined>();
  const [filterKnowledge, setFilterKnowledge] = useState<number | undefined>();

  const filtered = useMemo(() => {
    return questions
      .filter(q =>
        q.content.toLowerCase().includes(keyword.toLowerCase())
      )
      .filter(q => (filterSubject ? q.subjectId === filterSubject : true))
      .filter(q => (filterDifficulty ? q.difficulty === filterDifficulty : true))
      .filter(q => (filterKnowledge ? q.knowledgeBlockId === filterKnowledge : true));
  }, [questions, keyword, filterSubject, filterDifficulty, filterKnowledge]);

  const columns: ColumnsType<Question> = [
    {
      title: 'Môn học',
      render: (_, r) => subjects.find(s => s.id === r.subjectId)?.name || '-',
    },
    { title: 'Nội dung', dataIndex: 'content' },
    {
      title: 'Độ khó',
      dataIndex: 'difficulty',
      render: d => <Tag color="blue">{d}</Tag>,
    },
    {
      title: 'Khối kiến thức',
      render: (_, r) =>
        knowledgeBlocks.find(k => k.id === r.knowledgeBlockId)?.name || '-',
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

  const handleSubmit = (values: Partial<Question>) => {
    if (editing) {
      setQuestions(
        questions.map(q => (q.id === editing.id ? { ...q, ...values } as Question : q))
      );
    } else {
      const nextId = questions.length ? Math.max(...questions.map(q => q.id)) + 1 : 1;
      // create object explicitly so id is first attribute
      const { id: _ignore, ...rest } = values as Question;
      const q: Question = { id: nextId, ...(rest as Omit<Question, 'id'>) };
      setQuestions([...questions, q]);
    }
    setEditing(null);
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }} wrap>
        <Input.Search
          placeholder="Tìm câu hỏi"
          allowClear
          onChange={e => setKeyword(e.target.value)}
          style={{ width: 220 }}
        />
        <Select
          allowClear
          placeholder="Môn học"
          style={{ width: 140 }}
          options={subjects.map(s => ({ label: s.name, value: s.id }))}
          onChange={v => setFilterSubject(v)}
        />
        <Select
          allowClear
          placeholder="Độ khó"
          style={{ width: 140 }}
          options={difficultyOptions.map(d => ({ label: d, value: d }))}
          onChange={v => setFilterDifficulty(v as Difficulty)}
        />
        <Select
          allowClear
          placeholder="Khối kiến thức"
          style={{ width: 160 }}
          options={knowledgeBlocks.map(k => ({ label: k.name, value: k.id }))}
          onChange={v => setFilterKnowledge(v)}
        />
        <Button type="primary" onClick={() => setEditing({ id: 0, subjectId: 0, content: '', difficulty: 'Dễ', knowledgeBlockId: 0 })}>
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
        <QuestionForm
          open
          initialValues={editing.id ? editing : undefined}
          subjects={subjects}
          knowledgeBlocks={knowledgeBlocks}
          onCancel={() => setEditing(null)}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
};

// form component
import { Form, Modal } from 'antd';

interface QuestionFormProps {
  open: boolean;
  initialValues?: Question;
  subjects: Subject[];
  knowledgeBlocks: KnowledgeBlock[];
  onCancel: () => void;
  onSubmit: (values: Partial<Question>) => void;
}

const QuestionForm: React.FC<QuestionFormProps> = ({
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
      title={initialValues ? 'Sửa câu hỏi' : 'Thêm câu hỏi'}
      visible={open}
      onCancel={onCancel}
      width={600}
      onOk={() => {
        form.validateFields().then(values => {
          onSubmit(values as Question);
          form.resetFields();
        });
      }}
    >
      <Form form={form} initialValues={initialValues} layout="vertical">
        <Form.Item
          name="subjectId"
          label="Môn học"
          rules={[{ required: true, message: 'Chọn môn học' }]}
        >
          <Select
            options={subjects.map(s => ({ label: s.name, value: s.id }))}
          />
        </Form.Item>
        <Form.Item
          name="content"
          label="Nội dung câu hỏi"
          rules={[{ required: true, message: 'Nhập nội dung' }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item
          name="difficulty"
          label="Độ khó"
          rules={[{ required: true, message: 'Chọn độ khó' }]}
        >
          <Select options={difficultyOptions.map(d => ({ label: d, value: d }))} />
        </Form.Item>
        <Form.Item
          name="knowledgeBlockId"
          label="Khối kiến thức"
          rules={[{ required: true, message: 'Chọn khối kiến thức' }]}
        >
          <Select
            options={knowledgeBlocks.map(k => ({ label: k.name, value: k.id }))}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default QuestionsPage;
