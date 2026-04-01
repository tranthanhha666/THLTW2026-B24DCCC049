import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormRegistration = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
		useModel('registration');
	const { danhSach: clubs } = useModel('club.club');
	const [clubOptions, setClubOptions] = useState<any[]>([]);

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (record?._id) {
			form.setFieldsValue(record);
		}
	}, [record?._id, visibleForm]);

	useEffect(() => {
		if (clubs && clubs.length > 0) {
			setClubOptions(clubs.map((c: Club.IRecord) => ({ label: c.ten, value: c._id })));
		}
	}, [clubs]);

	const onFinish = async (values: any) => {
		const payload: Registration.IRecord = {
			...values,
		};

		if (edit) {
			putModel(record?._id ?? '', payload)
				.then()
				.catch((er: any) => console.log(er));
		} else {
			postModel(payload)
				.then(() => form.resetFields())
				.catch((er: any) => console.log(er));
		}
	};

	return (
		<Card title={(edit ? 'Chỉnh sửa ' : 'Thêm mới ') + 'đơn đăng ký'}>
			<Form onFinish={onFinish} form={form} layout="vertical">
				<Form.Item
					name="hoTen"
					label="Họ tên"
					rules={[...rules.required, ...rules.text]}
				>
					<Input placeholder="Họ tên ứng viên" />
				</Form.Item>

				<Form.Item
					name="email"
					label="Email"
					rules={[...rules.required, ...rules.email]}
				>
					<Input placeholder="Email" type="email" />
				</Form.Item>

				<Form.Item
					name="sdt"
					label="Số điện thoại"
					rules={[...rules.required, ...rules.soDienThoai]}
				>
					<Input placeholder="Số điện thoại" />
				</Form.Item>

				<Form.Item
					name="gioiTinh"
					label="Giới tính"
					rules={[...rules.required]}
				>
					<Select
						placeholder="Chọn giới tính"
						options={[
							{ label: 'Nam', value: 'Nam' },
							{ label: 'Nữ', value: 'Nữ' },
							{ label: 'Khác', value: 'Khác' },
						]}
					/>
				</Form.Item>

				<Form.Item
					name="diaChi"
					label="Địa chỉ"
					rules={[...rules.required, ...rules.text]}
				>
					<Input placeholder="Địa chỉ" />
				</Form.Item>

				<Form.Item
					name="soTruong"
					label="Sở trường"
					rules={[...rules.required, ...rules.text]}
				>
					<Input placeholder="Sở trường của bạn" />
				</Form.Item>

				<Form.Item
					name="clb"
					label="Câu lạc bộ"
					rules={[...rules.required]}
				>
					<Select
						placeholder="Chọn câu lạc bộ"
						options={clubOptions}
					/>
				</Form.Item>

				<Form.Item
					name="lyDoDangKy"
					label="Lý do đăng ký"
					rules={[...rules.required, ...rules.text]}
				>
					<Input.TextArea
						placeholder="Lý do bạn muốn tham gia câu lạc bộ"
						rows={3}
					/>
				</Form.Item>

				{edit && record?.ghiChu && (
					<Form.Item
						name="ghiChu"
						label="Ghi chú"
						rules={[...rules.text]}
					>
						<Input.TextArea
							placeholder="Ghi chú từ quản trị viên"
							rows={2}
						/>
					</Form.Item>
				)}

				<div className="form-footer">
					<Button loading={formSubmiting} htmlType="submit" type="primary">
						{!edit ? 'Thêm mới' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormRegistration;
