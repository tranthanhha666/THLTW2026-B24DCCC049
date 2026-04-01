import TinyEditor from '@/components/TinyEditor';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
	import { Button, Card, Checkbox, DatePicker, Form, Input } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormClub = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
		useModel('club.club');
	const title = props?.title ?? 'Câu lạc bộ';

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (record?._id) {
			form.setFieldsValue({
				...record,
				ngayThanhLap: record.ngayThanhLap ? moment(record.ngayThanhLap) : undefined,
			});
		}
	}, [record?._id, visibleForm]);

	const onFinish = async (values: any) => {
		const payload: Club.IRecord = {
			...values,
			ngayThanhLap: values.ngayThanhLap ? values.ngayThanhLap.format('YYYY-MM-DD') : undefined,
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
		<Card title={(edit ? 'Chỉnh sửa ' : 'Thêm mới ') + title?.toLowerCase()}>
			<Form onFinish={onFinish} form={form} layout="vertical">
				<Form.Item
					name="ten"
					label="Tên câu lạc bộ"
					rules={[...rules.required, ...rules.text, ...rules.length(250)]}
				>
					<Input placeholder="Tên câu lạc bộ" />
				</Form.Item>

				<Form.Item name="anhDaiDien" label="Ảnh đại diện">
					<Input placeholder="URL ảnh hoặc link ảnh" />
				</Form.Item>

				<Form.Item
					name="ngayThanhLap"
					label="Ngày thành lập"
					rules={[...rules.required]}
				>
					<DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
				</Form.Item>

				<Form.Item
					name="moTa"
					label="Mô tả (HTML)"
					rules={[...rules.required]}
				>
					<TinyEditor
						height={300}
						minHeight={200}
						onChange={(val) => form.setFieldsValue({ moTa: val })}
					/>
				</Form.Item>

				<Form.Item
					name="chuNhiem"
					label="Chủ nhiệm CLB"
					rules={[...rules.required, ...rules.text]}
				>
					<Input placeholder="Họ tên chủ nhiệm" />
				</Form.Item>

				<Form.Item name="hoatDong" valuePropName="checked" initialValue={true}>
					<Checkbox>Đang hoạt động</Checkbox>
				</Form.Item>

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

export default FormClub;
