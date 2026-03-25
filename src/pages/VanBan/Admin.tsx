import React, { useState } from 'react';
import { Tabs, Card, PageHeader, Space, Button, Divider } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import SoVanBangManagement from './components/SoVanBangManagement';
import QuyetDinhManagement from './components/QuyetDinhManagement';
import TruongThongTinManagement from './components/TruongThongTinManagement';
import ThongTinVanBangManagement from './components/ThongTinVanBangManagement';

const VanBanAdmin: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div style={{ padding: '24px' }}>
      <PageHeader
        title="Quản lý Văn bằng Tốt Nghiệp"
        subTitle="Hệ thống quản lý sổ văn bằng, quyết định tốt nghiệp và thông tin sinh viên"
        extra={[
          <Button key="refresh" icon={<ReloadOutlined />} onClick={handleRefresh}>
            Làm mới
          </Button>,
        ]}
      />

      <Card style={{ marginTop: '24px' }}>
        <Tabs defaultActiveKey="sovanbang" tabPosition="left">
          <Tabs.TabPane tab="Sổ Văn Bằng" key="sovanbang">
            <div style={{ paddingLeft: '24px' }}>
              <h3>Quản Lý Sổ Văn Bằng</h3>
              <Divider />
              <SoVanBangManagement key={`sovanbang-${refreshKey}`} onRefresh={handleRefresh} />
            </div>
          </Tabs.TabPane>

          <Tabs.TabPane tab="Quyết Định" key="quyetdinh">
            <div style={{ paddingLeft: '24px' }}>
              <h3>Quyết Định Tốt Nghiệp</h3>
              <Divider />
              <QuyetDinhManagement key={`quyetdinh-${refreshKey}`} onRefresh={handleRefresh} />
            </div>
          </Tabs.TabPane>

          <Tabs.TabPane tab="Cấu Hình Trường" key="truong">
            <div style={{ paddingLeft: '24px' }}>
              <h3>Cấu Hình Trường Thông Tin</h3>
              <Divider />
              <TruongThongTinManagement key={`truong-${refreshKey}`} onRefresh={handleRefresh} />
            </div>
          </Tabs.TabPane>

          <Tabs.TabPane tab="Văn Bằng Sinh Viên" key="vanbang">
            <div style={{ paddingLeft: '24px' }}>
              <h3>Quản Lý Thông Tin Văn Bằng</h3>
              <Divider />
              <ThongTinVanBangManagement key={`vanbang-${refreshKey}`} onRefresh={handleRefresh} />
            </div>
          </Tabs.TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default VanBanAdmin;

