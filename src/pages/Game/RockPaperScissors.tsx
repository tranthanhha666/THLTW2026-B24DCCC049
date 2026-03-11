import { Button, List, Space, Typography } from 'antd';
import { useState } from 'react';

const { Title, Text } = Typography;

type Choice = 'Kéo' | 'Búa' | 'Bao';

const choices: Choice[] = ['Kéo', 'Búa', 'Bao'];

interface Round {
  player: Choice;
  computer: Choice;
  result: 'Thắng' | 'Thua' | 'Hòa';
}

const computeResult = (p: Choice, c: Choice): Round['result'] => {
  if (p === c) return 'Hòa';
  // Kéo (scissors) beats Bao (paper)
  // Bao (paper) beats Búa (rock)
  // Búa (rock) beats Kéo (scissors)
  if (
    (p === 'Kéo' && c === 'Bao') ||
    (p === 'Bao' && c === 'Búa') ||
    (p === 'Búa' && c === 'Kéo')
  ) {
    return 'Thắng';
  }
  return 'Thua';
};

const RockPaperScissors: React.FC = () => {
  const [history, setHistory] = useState<Round[]>([]);

  const play = (playerChoice: Choice) => {
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    const result = computeResult(playerChoice, compChoice);
    setHistory(prev => [{ player: playerChoice, computer: compChoice, result }, ...prev]);
  };

  const clear = () => setHistory([]);

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Oẳn Tù Tì</Title>
      <Space style={{ marginBottom: 16 }}>
        {choices.map(c => (
          <Button key={c} type="primary" onClick={() => play(c)}>
            {c}
          </Button>
        ))}
        <Button danger onClick={clear} disabled={history.length === 0}>
          Xóa lịch sử
        </Button>
      </Space>
      <List
        bordered
        dataSource={history}
        renderItem={item => (
          <List.Item>
            <Text strong>{item.player}</Text> vs <Text strong>{item.computer}</Text> →{' '}
            <Text>{item.result}</Text>
          </List.Item>
        )}
      />
    </div>
  );
};

export default RockPaperScissors;
