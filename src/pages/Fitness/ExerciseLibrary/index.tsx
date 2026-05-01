import React, { useEffect, useState } from 'react';
import {
  Button,
  Input,
  Select,
  Row,
  Col,
  Card,
  Tag,
  Modal,
  Form,
  message,
  Space,
  Popconfirm,
  Empty,
  Spin,
} from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { Exercise, MuscleGroup, DifficultyLevel } from '@/models/fitness';
import * as fitnessService from '@/services/fitness';
import styles from './style.less';

const MUSCLE_GROUPS: MuscleGroup[] = [
  'Chest',
  'Back',
  'Legs',
  'Shoulders',
  'Arms',
  'Core',
  'Full Body',
];

const DIFFICULTY_LEVELS: DifficultyLevel[] = ['Easy', 'Medium', 'Hard'];

const ExerciseLibrary: React.FC = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterMuscleGroups, setFilterMuscleGroups] = useState<MuscleGroup[]>([]);
  const [filterDifficulty, setFilterDifficulty] = useState<DifficultyLevel | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    try {
      setLoading(true);
      const res = await fitnessService.queryExercises();
      setExercises(res.data || []);
    } catch (error) {
      message.error('Failed to fetch exercises');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = (record?: Exercise) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record);
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setFormVisible(true);
  };

  const handleCloseForm = () => {
    setFormVisible(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleSubmitForm = async (values: any) => {
    try {
      if (editingId) {
        await fitnessService.updateExercise(editingId, values);
        message.success('Exercise updated successfully');
      } else {
        await fitnessService.createExercise(values);
        message.success('Exercise added successfully');
      }
      handleCloseForm();
      fetchExercises();
    } catch (error) {
      message.error('Failed to save exercise');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fitnessService.deleteExercise(id);
      message.success('Exercise deleted successfully');
      fetchExercises();
    } catch (error) {
      message.error('Failed to delete exercise');
    }
  };

  const getDifficultyColor = (difficulty: DifficultyLevel): string => {
    switch (difficulty) {
      case 'Easy':
        return 'green';
      case 'Medium':
        return 'gold';
      case 'Hard':
        return 'red';
      default:
        return 'default';
    }
  };

  const filteredExercises = exercises.filter((exercise) => {
    const matchSearch = !searchText || exercise.name.toLowerCase().includes(searchText.toLowerCase());
    const matchMuscle =
      filterMuscleGroups.length === 0 ||
      exercise.muscleGroups.some((mg) => filterMuscleGroups.includes(mg));
    const matchDifficulty = !filterDifficulty || exercise.difficulty === filterDifficulty;

    return matchSearch && matchMuscle && matchDifficulty;
  });

  return (
    <div className={styles.exerciseLibraryContainer}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <h2>Exercise Library</h2>
        </Col>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenForm()}>
            Add Exercise
          </Button>
        </Col>
      </Row>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={8}>
          <Input
            placeholder="Search exercises..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Select
            mode="multiple"
            placeholder="Filter by muscle group"
            value={filterMuscleGroups}
            onChange={setFilterMuscleGroups}
            options={MUSCLE_GROUPS.map((mg) => ({ label: mg, value: mg }))}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Select
            placeholder="Filter by difficulty"
            value={filterDifficulty}
            onChange={setFilterDifficulty}
            options={[
              { label: 'Easy', value: 'Easy' },
              { label: 'Medium', value: 'Medium' },
              { label: 'Hard', value: 'Hard' },
            ]}
            allowClear
          />
        </Col>
      </Row>
      <Spin spinning={loading}>
        {filteredExercises.length > 0 ? (
          <Row gutter={[16, 16]}>
            {filteredExercises.map((exercise) => (
              <Col xs={24} sm={12} lg={8} key={exercise.id}>
                <Card
                  className={styles.exerciseCard}
                  onClick={() => {
                    setSelectedExercise(exercise);
                    setDetailVisible(true);
                  }}
                  hoverable
                >
                  <div className={styles.cardHeader}>
                    <h3>{exercise.name}</h3>
                    <div className={styles.actions}>
                      <Button
                        type="primary"
                        icon={<EditOutlined />}
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenForm(exercise);
                        }}
                      />
                      <Popconfirm
                        title="Delete Exercise"
                        description="Are you sure?"
                        onConfirm={(e) => {
                          e?.stopPropagation();
                          handleDelete(exercise.id);
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          danger
                          icon={<DeleteOutlined />}
                          size="small"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </Popconfirm>
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <div className={styles.difficulty}>
                      <Tag color={getDifficultyColor(exercise.difficulty)}>
                        {exercise.difficulty}
                      </Tag>
                    </div>

                    <div className={styles.muscleGroups}>
                      {exercise.muscleGroups.map((mg) => (
                        <Tag key={mg} color="cyan" style={{ margin: '2px' }}>
                          {mg}
                        </Tag>
                      ))}
                    </div>

                    <p className={styles.description}>{exercise.description}</p>

                    <div className={styles.calories}>
                      <span className={styles.label}>Calories/Hour:</span>
                      <span className={styles.value}>{exercise.caloriesPerHour} kcal</span>
                    </div>
                  </div>

                  <div className={styles.cardFooter}>
                    <Button
                      type="link"
                      block
                      onClick={() => {
                        setSelectedExercise(exercise);
                        setDetailVisible(true);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <Empty description="No exercises found" />
        )}
      </Spin>
      <Modal
        title={selectedExercise?.name}
        open={detailVisible}
        onCancel={() => setDetailVisible(false)}
        width={600}
        footer={null}
      >
        {selectedExercise && (
          <div className={styles.detailContent}>
            <div className={styles.section}>
              <span className={styles.label}>Difficulty:</span>
              <Tag color={getDifficultyColor(selectedExercise.difficulty)}>
                {selectedExercise.difficulty}
              </Tag>
            </div>

            <div className={styles.section}>
              <span className={styles.label}>Muscle Groups:</span>
              <div>
                {selectedExercise.muscleGroups.map((mg) => (
                  <Tag key={mg} color="cyan" style={{ margin: '2px' }}>
                    {mg}
                  </Tag>
                ))}
              </div>
            </div>

            <div className={styles.section}>
              <span className={styles.label}>Description:</span>
              <p>{selectedExercise.description}</p>
            </div>

            <div className={styles.section}>
              <span className={styles.label}>Instructions:</span>
              <p>{selectedExercise.instructions}</p>
            </div>

            <div className={styles.section}>
              <span className={styles.label}>Calories per Hour:</span>
              <p>{selectedExercise.caloriesPerHour} kcal</p>
            </div>
          </div>
        )}
      </Modal>
      <Modal
        title={editingId ? 'Edit Exercise' : 'Add Exercise'}
        open={formVisible}
        onCancel={handleCloseForm}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmitForm}>
          <Form.Item
            name="name"
            label="Exercise Name"
            rules={[{ required: true, message: 'Please enter exercise name' }]}
          >
            <Input placeholder="e.g., Push-ups" />
          </Form.Item>

          <Form.Item
            name="muscleGroups"
            label="Muscle Groups"
            rules={[{ required: true, message: 'Please select muscle groups' }]}
          >
            <Select
              mode="multiple"
              options={MUSCLE_GROUPS.map((mg) => ({ label: mg, value: mg }))}
            />
          </Form.Item>

          <Form.Item
            name="difficulty"
            label="Difficulty Level"
            rules={[{ required: true, message: 'Please select difficulty' }]}
          >
            <Select
              options={[
                { label: 'Easy', value: 'Easy' },
                { label: 'Medium', value: 'Medium' },
                { label: 'Hard', value: 'Hard' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={2} placeholder="Short description" />
          </Form.Item>

          <Form.Item
            name="instructions"
            label="Instructions"
            rules={[{ required: true, message: 'Please enter instructions' }]}
          >
            <Input.TextArea rows={4} placeholder="Detailed instructions" />
          </Form.Item>

          <Form.Item
            name="caloriesPerHour"
            label="Calories per Hour"
            rules={[{ required: true, message: 'Please enter calories' }]}
          >
            <input type="number" min={0} style={{ width: '100%', padding: '4px 8px' }} />
          </Form.Item>

          <Form.Item>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={handleCloseForm}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Save
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ExerciseLibrary;
