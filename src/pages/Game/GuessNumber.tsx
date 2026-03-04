import { Button, Input, Typography, Space } from 'antd';
import { useState } from 'react';

const { Title, Text } = Typography;

const GuessNumber: React.FC = () => {
  // secret number is generated once per component mount
  const [secret] = useState<number>(() => Math.floor(Math.random() * 100) + 1);
  const [turns, setTurns] = useState<number>(10);
  const [guess, setGuess] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const doGuess = () => {
    if (turns <= 0) {
      return;
    }

    const g = parseInt(guess, 10);
    if (isNaN(g) || g < 1 || g > 100) {
      setMessage('Vui lòng nhập số từ 1 đến 100.');
      return;
    }

    if (g === secret) {
      setMessage('🎉 Chúc mừng! Bạn đã đoán đúng!');
      setTurns(0);
      return;
    }

    if (g < secret) {
      setMessage('Bạn đoán quá thấp!');
    } else {
      setMessage('Bạn đoán quá cao!');
    }

    setTurns(prev => prev - 1);

    if (turns - 1 === 0) {
      setMessage(`Bạn đã hết lượt! Số đúng là ${secret}.`);
    }
  };

  const reset = () => {
    // force a full reload of the component by navigating or simple window.location
    // in this simple page we can just reload
    window.location.reload();
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Game đoán số</Title>
      <Text>Bạn có <strong>{turns}</strong> lượt.</Text>
      <Space style={{ marginTop: 12 }}>
        <Input
          style={{ width: 120 }}
          value={guess}
          onChange={e => setGuess(e.target.value)}
          disabled={turns === 0}
          placeholder="1 - 100"
          type="number"
          min={1}
          max={100}
        />
        <Button type="primary" onClick={doGuess} disabled={turns === 0}>
          Đoán
        </Button>
        <Button onClick={reset}>Chơi lại</Button>
      </Space>
      <div style={{ marginTop: 16 }}>
        <Text>{message}</Text>
      </div>
    </div>
  );
};

export default GuessNumber;
