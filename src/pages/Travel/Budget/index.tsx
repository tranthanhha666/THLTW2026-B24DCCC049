import React, { useEffect, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Table,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Statistic,
  Space,
  Empty,
  message,
  Popconfirm,
  Tag,
  Alert,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  WarningOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import { useBudgetService } from '@/services/Travel/budget';

const CATEGORIES = [
  { label: 'Ăn uống', value: 'food' },
  { label: 'Lưu trú', value: 'accommodation' },
  { label: 'Di chuyển', value: 'transport' },
  { label: 'Hoạt động', value: 'activity' },
  { label: 'Khác', value: 'other' },
];

interface BudgetModalProps {
  visible: boolean;
  loading: boolean;
  initialData?: Travel.IBudget;
  onSubmit: (data: Travel.IBudget) => void;
  onCancel: () => void;
}

const BudgetForm: React.FC<BudgetModalProps> = ({
  visible,
  loading,
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [form] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const data: Travel.IBudget = {
        id: initialData?.id || '',
        itineraryId: initialData?.itineraryId || '',
        ...values,
      };
      onSubmit(data);
      form.resetFields();
    } catch {
      // Form validation failed
    }
  };

  return (
    <Modal
      title={initialData ? 'Chỉnh sửa ngân sách' : 'Thêm hạng mục ngân sách'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      confirmLoading={loading}
    >
      <Form form={form} layout="vertical" initialValues={initialData}>
        <Form.Item
          name="category"
          label="Hạng mục"
          rules={[{ required: true }]}
        >
          <Select options={CATEGORIES} />
        </Form.Item>

        <Form.Item
          name="description"
          label="Mô tả"
          rules={[{ required: true }]}
        >
          <Input placeholder="VD: Vé máy bay" />
        </Form.Item>

        <Form.Item
          name="plannedAmount"
          label="Ngân sách dự kiến (VND)"
          rules={[{ required: true }]}
        >
          <InputNumber min={0} />
        </Form.Item>

        <Form.Item
          name="actualAmount"
          label="Chi phí thực tế (VND)"
        >
          <InputNumber min={0} />
        </Form.Item>

        <Form.Item
          name="date"
          label="Ngày chi tiêu"
        >
          <Input type="date" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

const BudgetManager: React.FC = () => {
  const [budgets, setBudgets] = useState<Travel.IBudget[]>([]);
  const [summary, setSummary] = useState<Travel.IBudgetSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<Travel.IBudget | undefined>();

  const service = useBudgetService();
  const itineraryId = localStorage.getItem('selectedItineraryId') || '1';

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const [budgetsData, summaryData] = await Promise.all([
        service.getBudgets(itineraryId),
        service.getBudgetSummary(itineraryId),
      ]);
      setBudgets(budgetsData.data?.data?.result || budgetsData.data?.data || []);
      setSummary(summaryData);
    } catch (error) {
      message.error('Tải dữ liệu thất bại');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleCreate = () => {
    setSelectedRecord(undefined);
    setModalVisible(true);
  };

  const handleEdit = (record: Travel.IBudget) => {
    setSelectedRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await service.deleteBudget(id);
      message.success('Xóa thành công');
      fetchBudgets();
    } catch (error) {
      message.error('Xóa thất bại');
      console.error(error);
    }
  };

  const handleSubmit = async (formData: Travel.IBudget) => {
    setLoading(true);
    try {
      if (formData.id) {
        await service.updateBudget(formData.id, formData);
        message.success('Cập nhật thành công');
      } else {
        await service.createBudget(formData);
        message.success('Tạo mới thành công');
      }
      setModalVisible(false);
      fetchBudgets();
    } catch (error) {
      message.error('Lưu thất bại');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryLabel = (category: string): string => {
    return CATEGORIES.find(c => c.value === category)?.label || category;
  };

  const columns = [
    {
      title: 'Hạng mục',
      dataIndex: 'category',
      key: 'category',
      render: (text: string) => <Tag>{getCategoryLabel(text)}</Tag>,
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Dự kiến',
      dataIndex: 'plannedAmount',
      key: 'plannedAmount',
      render: (text: number) => text.toLocaleString() + ' đ',
    },
    {
      title: 'Thực tế',
      dataIndex: 'actualAmount',
      key: 'actualAmount',
      render: (text?: number) => (text ? text.toLocaleString() + ' đ' : '-'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: Travel.IBudget) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title="Xóa hạng mục - Chắc chắn xóa?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger size="small" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (!summary) {
    return <Empty description="Không có dữ liệu" />;
  }

  const isExceeded = summary.totalActual > summary.totalPlanned;
  const remaining = summary.totalPlanned - summary.totalActual;

  return (
    <PageContainer>
      {isExceeded && summary.totalActual > 0 && (
        <Alert
          message="Cảnh báo: Vượt quá ngân sách!"
          description={`Bạn đã chi ${summary.totalActual.toLocaleString()}đ, vượt quá ngân sách ${(summary.totalActual - summary.totalPlanned).toLocaleString()}đ`}
          type="error"
          showIcon
          icon={<WarningOutlined />}
          style={{ marginBottom: '24px' }}
        />
      )}

      {!isExceeded && summary.totalActual > 0 && (
        <Alert
          message="Bạn đang trong khuôn khổ ngân sách"
          description={`Còn lại: ${remaining.toLocaleString()}đ`}
          type="success"
          showIcon
          icon={<CheckCircleOutlined />}
          style={{ marginBottom: '24px' }}
        />
      )}

      {/* Summary Cards */}
      <Row gutter={16} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Ngân sách dự kiến"
              value={summary.totalPlanned}
              suffix="đ"
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Chi phí thực tế"
              value={summary.totalActual}
              suffix="đ"
              valueStyle={{ color: isExceeded ? '#ff4d4f' : '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Còn lại"
              value={Math.max(remaining, 0)}
              suffix="đ"
              valueStyle={{ color: remaining >= 0 ? '#52c41a' : '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Tỉ lệ"
              value={
                summary.totalPlanned > 0
                  ? Math.round((summary.totalActual / summary.totalPlanned) * 100)
                  : 0
              }
              suffix="%"
              valueStyle={{
                color:
                  summary.totalActual <= summary.totalPlanned ? '#52c41a' : '#ff4d4f',
              }}
            />
          </Card>
        </Col>
      </Row>

      {/* Category Breakdown */}
      <Card title="Phân bổ theo hạng mục" style={{ marginBottom: '24px' }}>
        <Row gutter={16}>
          {Object.entries(summary.byCategory).map(([category, data]) => (
            <Col xs={24} sm={12} md={8} lg={4.8} key={category}>
              <Card>
                <Statistic
                  title={getCategoryLabel(category)}
                  value={data.percentage}
                  suffix="%"
                  valueStyle={{ fontSize: '14px' }}
                />
                <div style={{ fontSize: '12px', marginTop: '8px', color: '#666' }}>
                  Dự kiến: {data.planned.toLocaleString()}đ
                </div>
                <div style={{ fontSize: '12px', color: '#666' }}>
                  Thực tế: {data.actual.toLocaleString()}đ
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Budget Items Table */}
      <Card title="Chi tiết ngân sách">
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreate}
          style={{ marginBottom: '16px' }}
        >
          Thêm hạng mục
        </Button>

        <Table
          columns={columns}
          dataSource={budgets}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 20 }}
        />
      </Card>

      <BudgetForm
        visible={modalVisible}
        loading={loading}
        initialData={selectedRecord}
        onSubmit={handleSubmit}
        onCancel={() => setModalVisible(false)}
      />
    </PageContainer>
  );
};

export default BudgetManager;
