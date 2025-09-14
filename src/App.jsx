import { useState } from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';

const { Title, Paragraph } = Typography;

function App() {
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    setSubmittedData(formData);
    setFormData({ name: '', description: '' });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f0f2f5',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',  
        fontFamily: 'Arial, sans-serif',
        padding: 20,
      }}
    >
      <div style={{ width: 400 }}>
        <Card
          style={{
            borderRadius: 12,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            padding: 30,
            backgroundColor: '#ffffff',
            marginBottom: 20,
          }}
        >
          <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
            Feedback Form
          </Title>

          <Form layout="vertical" onFinish={handleSubmit}>
            <Form.Item label="Name" required>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                style={{ borderRadius: 8, padding: 10 }}
              />
            </Form.Item>

            <Form.Item label="Description" required>
              <Input.TextArea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter a description"
                rows={4}
                style={{ borderRadius: 8, padding: 10 }}
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                style={{
                  width: '100%',
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                }}
              >
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {submittedData && (
          <Card
            title="Submitted Data"
            style={{
              borderRadius: 12,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              backgroundColor: '#ffffff',
            }}
          >
            <Paragraph>
              <strong>Name:</strong> {submittedData.name}
            </Paragraph>
            <Paragraph>
              <strong>Description:</strong> {submittedData.description}
            </Paragraph>
          </Card>
        )}
      </div>
    </div>
  );
}

export default App;


