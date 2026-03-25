import React, { useState } from 'react';
import { Button, Table, Modal, Space, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { quyetDinhService } from '@/services/VanBan';
import QuyetDinhFormDetail from './QuyetDinhFormDetail';
import dayjs from 'dayjs';

interface QuyetDinhFormProps {
  quyetDinhList: VanBan.IQuyetDinhAPI[];
  loading: boolean;
  onRefresh: () => void;
}

const QuyetDinhComponent: React.FC<QuyetDinhFormProps> = ({
  quyetDinhList,
  loading,
  onRefresh,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const columns = [
    {
      title: 'Số QĐ',
      dataIndex: 'soQD',
      key: 'soQD',
    },
    {
      title: 'Ngày ban hành',
      dataIndex: 'ngayBanHanh',
      key: 'ngayBanHanh',
      render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Trích yếu',
      dataIndex: 'trichYeu',
      key: 'trichYeu',
    },
    {
      title: 'Tổng SV',
      dataIndex: 'tongSoSinhVien',
      key: 'tongSoSinhVien',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: VanBan.IQuyetDinhAPI) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditingId(record.id);
              setModalVisible(true);
            }}
          />
          <Popconfirm
            title="Xóa quyết định?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleDelete = async (id: string) => {
    try {
      await quyetDinhService.delete(id);
      message.success('Xóa thành công');
      onRefresh();
    } catch (error) {
      message.error('Lỗi khi xóa');
    }
  };

  return (
    <div>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => {
          setEditingId(null);
          setModalVisible(true);
        }}
        style={{ marginBottom: 16 }}
      >
        Tạo quyết định
      </Button>

      <Table
        columns={columns}
        dataSource={quyetDinhList}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title={editingId ? 'Cập nhật quyết định' : 'Tạo quyết định'}
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        destroyOnClose
      >
        <QuyetDinhFormDetail
          editingId={editingId}
          onSuccess={() => {
            setModalVisible(false);
            onRefresh();
          }}
        />
      </Modal>
    </div>
  );
};

export default QuyetDinhComponent;
