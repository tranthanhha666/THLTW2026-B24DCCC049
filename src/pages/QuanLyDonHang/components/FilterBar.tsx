import React from 'react';
import { Row, Col, Input, Select, DatePicker, Button, Card } from 'antd';
import { SearchOutlined, ClearOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

interface FilterBarProps {
  filters: {
    search: string;
    status: OrderManagement.OrderStatus | '';
    dateFrom: string;
    dateTo: string;
    sortField: string;
    sortOrder: 'asc' | 'desc' | undefined;
  };
  onFilterChange: (filters: any) => void;
  onReset: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange, onReset }) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filters,
      search: e.target.value,
    });
  };

  const handleStatusChange = (value: OrderManagement.OrderStatus | '') => {
    onFilterChange({
      ...filters,
      status: value,
    });
  };

  const handleDateFromChange = (date: any) => {
    onFilterChange({
      ...filters,
      dateFrom: date ? date.format('YYYY-MM-DD') : '',
    });
  };

  const handleDateToChange = (date: any) => {
    onFilterChange({
      ...filters,
      dateTo: date ? date.format('YYYY-MM-DD') : '',
    });
  };

  const handleSortChange = (value: string) => {
    onFilterChange({
      ...filters,
      sortField: value,
    });
  };

  return (
    <Card style={{ marginBottom: 24, borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Input
            placeholder="Tìm mã đơn hoặc khách hàng"
            prefix={<SearchOutlined />}
            value={filters.search}
            onChange={handleSearchChange}
            allowClear
          />
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Select
            placeholder="Lọc theo trạng thái"
            allowClear
            value={filters.status || undefined}
            onChange={handleStatusChange}
            options={[
              { label: 'Chờ xác nhận', value: 'PENDING' },
              { label: 'Đang giao', value: 'SHIPPING' },
              { label: 'Hoàn thành', value: 'COMPLETED' },
              { label: 'Hủy', value: 'CANCELLED' },
            ]}
            style={{ width: '100%' }}
          />
        </Col>

        <Col xs={24} sm={12} md={5}>
          <DatePicker
            placeholder="Từ ngày"
            format="DD/MM/YYYY"
            value={filters.dateFrom ? dayjs(filters.dateFrom) : (null as any)}
            onChange={handleDateFromChange}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>

        <Col xs={24} sm={12} md={5}>
          <DatePicker
            placeholder="Đến ngày"
            format="DD/MM/YYYY"
            value={filters.dateTo ? dayjs(filters.dateTo) : (null as any)}
            onChange={handleDateToChange}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Select
            placeholder="Sắp xếp theo"
            value={filters.sortField}
            onChange={handleSortChange}
            options={[
              { label: 'Ngày mới nhất', value: 'orderDate_desc' },
              { label: 'Ngày cũ nhất', value: 'orderDate_asc' },
              { label: 'Tiền cao nhất', value: 'totalAmount_desc' },
              { label: 'Tiền thấp nhất', value: 'totalAmount_asc' },
            ]}
            style={{ width: '100%' }}
          />
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Button icon={<ClearOutlined />} block onClick={onReset}>
            Xóa bộ lọc
          </Button>
        </Col>
      </Row>
    </Card>
  );
};

export default FilterBar;
