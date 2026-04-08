import React, { useEffect, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Space,
  Input,
  Select,
  Rate,
  Tag,
  Empty,
  Spin,
  message,
  Tooltip,
  Badge,
  Drawer,
  Divider,
  List,
  Statistic,
} from 'antd';
import {
  HeartOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  HeartFilled,
  FilterOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import { useDestinationService } from '@/services/Travel/destination';
import { mockDestinations } from '../mockData';

interface DestinationCardProps {
  destination: Travel.IDestination;
  onViewDetail: (destination: Travel.IDestination) => void;
  onAddToItinerary: (destination: Travel.IDestination) => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onViewDetail,
  onAddToItinerary,
}) => {
  const [liked, setLiked] = useState(false);

  const TYPE_LABEL: Record<string, string> = {
    beach: 'Biển',
    mountain: 'Núi',
    city: 'Thành phố',
    historical: 'Di tích',
    other: 'Khác',
  };

  const TYPE_COLOR: Record<string, string> = {
    beach: 'cyan',
    mountain: 'green',
    city: 'blue',
    historical: 'orange',
    other: 'default',
  };

  return (
    <Card
      hoverable
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      cover={
        <div
          style={{
            height: '200px',
            overflow: 'hidden',
            backgroundColor: '#f0f0f0',
            position: 'relative',
          }}
        >
          <img
            alt={destination.name}
            src={destination.image || 'https://via.placeholder.com/300x200'}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <Badge
            count={`${destination.rating.toFixed(1)}⭐`}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              backgroundColor: 'rgba(255, 193, 7, 0.9)',
              color: '#333',
              borderRadius: '4px',
              padding: '2px 8px',
              fontSize: '12px',
            }}
          />
        </div>
      }
      onClick={() => onViewDetail(destination)}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        {/* Destination name and type */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 8px 0', marginRight: '8px' }}>{destination.name}</h3>
            <Tag color={TYPE_COLOR[destination.type]}>{TYPE_LABEL[destination.type]}</Tag>
          </div>
          <Tooltip title={liked ? 'Bỏ yêu thích' : 'Yêu thích'}>
            <Button
              type="text"
              size="small"
              icon={liked ? <HeartFilled /> : <HeartOutlined />}
              onClick={e => {
                e.stopPropagation();
                setLiked(!liked);
              }}
              style={{ color: liked ? '#ff4d4f' : undefined }}
            />
          </Tooltip>
        </div>

        {/* Address */}
        <Space size={4} style={{ color: '#666', fontSize: '12px' }}>
          <EnvironmentOutlined />
          <span>{destination.address}</span>
        </Space>

        {/* Viewing time */}
        <Space size={4} style={{ color: '#666', fontSize: '12px' }}>
          <ClockCircleOutlined />
          <span>{destination.viewingTime} phút</span>
        </Space>

        {/* Rating */}
        <Rate disabled defaultValue={destination.rating} style={{ fontSize: '12px' }} />

        {/* Price info */}
        <div style={{ backgroundColor: '#f5f5f5', padding: '8px', borderRadius: '4px' }}>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
            Chi phí ước tính:
          </div>
          <Row gutter={8}>
            <Col span={8}>
              <Statistic
                title="Ăn"
                value={destination.priceFood}
                suffix="đ"
                valueStyle={{ fontSize: '12px' }}
              />
            </Col>
            <Col span={8}>
              <Statistic
                title="Lưu"
                value={destination.priceAccommodation}
                suffix="đ"
                valueStyle={{ fontSize: '12px' }}
              />
            </Col>
            <Col span={8}>
              <Statistic
                title="Di chuyển"
                value={destination.priceTransport}
                suffix="đ"
                valueStyle={{ fontSize: '12px' }}
              />
            </Col>
          </Row>
        </div>

        {/* Actions */}
        <Space style={{ width: '100%', marginTop: '8px' }}>
          <Button
            type="primary"
            block
            size="small"
            onClick={e => {
              e.stopPropagation();
              onAddToItinerary(destination);
            }}
          >
            Thêm vào kế hoạch
          </Button>
        </Space>
      </Space>
    </Card>
  );
};

const DesinationDetailDrawer: React.FC<{
  destination?: Travel.IDestination;
  onClose: () => void;
}> = ({ destination, onClose }) => {
  if (!destination) return null;

  const TYPE_LABEL: Record<string, string> = {
    beach: 'Biển',
    mountain: 'Núi',
    city: 'Thành phố',
    historical: 'Di tích',
    other: 'Khác',
  };

  return (
    <Drawer
      placement="right"
      onClose={onClose}
      title="Chi tiết điểm đến"
      width={400}
    >
      <img
        src={destination.image}
        alt={destination.name}
        style={{ width: '100%', borderRadius: '4px', marginBottom: '16px' }}
      />
      <h2>{destination.name}</h2>
      <Tag style={{ marginBottom: '16px' }}>{TYPE_LABEL[destination.type]}</Tag>
      <Divider />
      <List
        size="small"
        dataSource={[
          {
            label: 'Địa chỉ',
            value: destination.address,
          },
          {
            label: 'Đánh giá',
            value: (
              <Space>
                <Rate disabled defaultValue={destination.rating} />
                <span>{destination.rating.toFixed(1)}★</span>
              </Space>
            ),
          },
          {
            label: 'Thời gian tham quan',
            value: `${destination.viewingTime} phút`,
          },
          {
            label: 'Mô tả',
            value: destination.description,
          },
        ]}
        renderItem={item => (
          <List.Item>
            <List.Item.Meta title={item.label} description={item.value} />
          </List.Item>
        )}
      />
      <Divider>Chi phí ước tính</Divider>
      <Row gutter={16}>
        <Col span={12}>
          <Statistic
            title="Ăn uống"
            value={destination.priceFood}
            suffix="VND"
          />
        </Col>
        <Col span={12}>
          <Statistic
            title="Lưu trú"
            value={destination.priceAccommodation}
            suffix="VND"
          />
        </Col>
      </Row>
      <Row gutter={16} style={{ marginTop: '16px' }}>
        <Col span={12}>
          <Statistic
            title="Di chuyển"
            value={destination.priceTransport}
            suffix="VND"
          />
        </Col>
      </Row>
    </Drawer>
  );
};

const TravelHome: React.FC = () => {
  const [destinations, setDestinations] = useState<Travel.IDestination[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<string | undefined>();
  const [ratingFilter, setRatingFilter] = useState<number | undefined>();
  const [selectedDestination, setSelectedDestination] = useState<Travel.IDestination>();
  const [filterDrawerVisible, setFilterDrawerVisible] = useState(false);

  const service = useDestinationService();

  const TYPE_OPTIONS = [
    { label: 'Biển', value: 'beach' },
    { label: 'Núi', value: 'mountain' },
    { label: 'Thành phố', value: 'city' },
    { label: 'Di tích lịch sử', value: 'historical' },
    { label: 'Khác', value: 'other' },
  ];

  const fetchDestinations = async () => {
    setLoading(true);
    try {
      const result = await service.getDestinations({
        search: searchText,
        type: typeFilter,
        minRating: ratingFilter,
      });
      setDestinations(result.data?.data?.result || result.data?.data || mockDestinations);
    } catch (error) {
      message.error('Tải danh sách thất bại');
      console.error(error);
      setDestinations(mockDestinations);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, [searchText, typeFilter, ratingFilter]);

  const handleAddToItinerary = (destination: Travel.IDestination) => {
    message.info('Chuyển đến trang tạo lịch trình với ' + destination.name);
    // Navigate to itinerary creation with selected destination
  };

  return (
    <PageContainer>
      <Card style={{ marginBottom: '24px' }}>
        <Row gutter={16} align="middle">
          <Col xs={24} sm={12} md={8}>
            <Input.Search
              placeholder="Tìm kiếm điểm đến"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
              size="large"
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Select
              placeholder="Lọc theo loại hình"
              value={typeFilter}
              onChange={setTypeFilter}
              options={[{ label: 'Tất cả', value: undefined }, ...TYPE_OPTIONS]}
              style={{ width: '100%' }}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Button
              icon={<FilterOutlined />}
              onClick={() => setFilterDrawerVisible(true)}
            >
              Bộ lọc nâng cao
            </Button>
          </Col>
        </Row>
      </Card>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <Spin size="large" tip="Đang tải..." />
        </div>
      ) : destinations.length === 0 ? (
        <Empty description="Không tìm thấy điểm đến" />
      ) : (
        <Row gutter={[16, 16]}>
          {destinations.map(destination => (
            <Col key={destination.id} xs={24} sm={12} md={8} lg={6}>
              <DestinationCard
                destination={destination}
                onViewDetail={setSelectedDestination}
                onAddToItinerary={handleAddToItinerary}
              />
            </Col>
          ))}
        </Row>
      )}

      <DesinationDetailDrawer
        destination={selectedDestination}
        onClose={() => setSelectedDestination(undefined)}
      />

      {/* Advanced filter drawer */}
      <Drawer
        placement="left"
        onClose={() => setFilterDrawerVisible(false)}
        title="Bộ lọc nâng cao"
        visible={filterDrawerVisible}
      >
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div>
            <div style={{ marginBottom: '8px', fontWeight: '600' }}>Đánh giá tối thiểu</div>
            <Rate
              value={ratingFilter}
              onChange={setRatingFilter}
            />
          </div>
        </Space>
      </Drawer>
    </PageContainer>
  );
};

export default TravelHome;
