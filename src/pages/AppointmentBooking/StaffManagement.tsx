import { Table, Button, Space, Modal, Form, Input, InputNumber, Select, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useState } from 'react';
import { Staff, WorkingSchedule } from '@/types';

const { Option } = Select;

const StaffManagement: React.FC = () => {
  const { staff, setStaff } = useModel('store');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [form] = Form.useForm();

  const showModal = (staff?: Staff) => {
    setEditingStaff(staff || null);
    if (staff) {
      form.setFieldsValue(staff);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingStaff(null);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editingStaff) {
        // Update
        setStaff(staff.map(s => s.id === editingStaff.id ? { ...s, ...values } : s));
        message.success('Cập nhật nhân viên thành công');
      } else {
        // Add
        const newStaff: Staff = {
          ...values,
          id: Math.max(...staff.map(s => s.id), 0) + 1,
        };
        setStaff([...staff, newStaff]);
        message.success('Thêm nhân viên thành công');
      }
      handleCancel();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc muốn xóa nhân viên này?',
      onOk: () => {
        setStaff(staff.filter(s => s.id !== id));
        message.success('Xóa nhân viên thành công');
      },
    });
  };

  const columns: ColumnsType<Staff> = [
    {
      title: 'Tên nhân viên',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Khách tối đa/ngày',
      dataIndex: 'maxCustomersPerDay',
      sorter: (a, b) => a.maxCustomersPerDay - b.maxCustomersPerDay,
    },
    {
      title: 'Lịch làm việc',
      render: (_, record) => (
        <div>
          {record.schedule.map((s, index) => (
            <div key={index}>
              {s.day}: {s.startTime} - {s.endTime}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Thao tác',
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => showModal(record)}>
            Sửa
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <>
      <Button type="primary" onClick={() => showModal()} style={{ marginBottom: 16 }}>
        Thêm nhân viên
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={staff}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingStaff ? 'Sửa nhân viên' : 'Thêm nhân viên'}
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={handleCancel}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Tên nhân viên"
            rules={[{ required: true, message: 'Vui lòng nhập tên nhân viên' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="maxCustomersPerDay"
            label="Khách tối đa/ngày"
            rules={[{ required: true, message: 'Vui lòng nhập số khách tối đa' }]}
          >
            <InputNumber min={1} />
          </Form.Item>

          <Form.Item label="Lịch làm việc">
            <Form.List name="schedule">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                      <Form.Item
                        {...restField}
                        name={[name, 'day']}
                        rules={[{ required: true, message: 'Chọn ngày' }]}
                      >
                        <Select placeholder="Ngày" style={{ width: 120 }}>
                          {daysOfWeek.map(day => (
                            <Option key={day} value={day}>
                              {day}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'startTime']}
                        rules={[{ required: true, message: 'Giờ bắt đầu' }]}
                      >
                        <Input placeholder="HH:MM" style={{ width: 80 }} />
                      </Form.Item>
                      -
                      <Form.Item
                        {...restField}
                        name={[name, 'endTime']}
                        rules={[{ required: true, message: 'Giờ kết thúc' }]}
                      >
                        <Input placeholder="HH:MM" style={{ width: 80 }} />
                      </Form.Item>
                      <Button type="link" onClick={() => remove(name)}>
                        Xóa
                      </Button>
                    </Space>
                  ))}
                  <Form.Item>
                    <Button type="dashed" onClick={() => add()} block>
                      Thêm ngày làm việc
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default StaffManagement;