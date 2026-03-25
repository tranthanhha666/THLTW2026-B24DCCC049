import React from 'react';
import { Card, Empty } from 'antd';

const VanBanManagement: React.FC = () => {
  return (
    <Card>
      <h1>Quản lý Sổ Văn Bằng & Quyết Định</h1>
      <Empty 
        description="Chờ cấu hình Backend API"
        style={{ marginTop: 40 }}
      >
        <p>Vui lòng tham khảo INTEGRATION_GUIDE.md để cấu hình các endpoint:</p>
        <ul style={{ textAlign: 'left' }}>
          <li>GET/POST /api/van-ban/so-van-bang</li>
          <li>GET/POST /api/van-ban/quyet-dinh</li>
        </ul>
      </Empty>
    </Card>
  );
};

export default VanBanManagement;

