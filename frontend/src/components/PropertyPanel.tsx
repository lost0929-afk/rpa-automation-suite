import React, { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Select, Typography, Divider, Button } from 'antd';
import { Graph, Node } from '@antv/x6';
import { SaveOutlined } from '@ant-design/icons';

const { Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

interface PropertyPanelProps {
  node: Node | null;
  graph: Graph | null;
}

// 节点参数配置
const nodeConfig: Record<string, Array<{
  name: string;
  label: string;
  type: 'input' | 'number' | 'select' | 'textarea';
  options?: { label: string; value: string }[];
  required?: boolean;
}>> = {
  log: [
    { name: 'message', label: '日志内容', type: 'input', required: true },
  ],
  delay: [
    { name: 'seconds', label: '等待时间(秒)', type: 'number', required: true },
  ],
  run_command: [
    { name: 'command', label: '命令内容', type: 'textarea', required: true },
  ],
  message_box: [
    { name: 'text', label: '提示内容', type: 'textarea', required: true },
  ],
  mouse_move: [
    { name: 'x', label: 'X坐标', type: 'number', required: true },
    { name: 'y', label: 'Y坐标', type: 'number', required: true },
  ],
  mouse_click: [],
  mouse_double_click: [],
  mouse_right_click: [],
  window_active: [
    { name: 'title', label: '窗口标题', type: 'input', required: true },
  ],
  key_input: [
    { name: 'text', label: '输入内容', type: 'textarea', required: true },
  ],
  key_shortcut: [
    { name: 'keys', label: '快捷键组合', type: 'input', required: true, placeholder: '例如: ctrl+c' },
  ],
  open_url: [
    { name: 'url', label: '网址', type: 'input', required: true },
  ],
  excel_read: [
    { name: 'file', label: '文件路径', type: 'input', required: true },
    { name: 'sheet', label: '工作表名', type: 'input', required: true },
    { name: 'cell', label: '单元格', type: 'input', required: true, placeholder: '例如: A1' },
  ],
  excel_write: [
    { name: 'file', label: '文件路径', type: 'input', required: true },
    { name: 'sheet', label: '工作表名', type: 'input', required: true },
    { name: 'cell', label: '单元格', type: 'input', required: true, placeholder: '例如: A1' },
    { name: 'value', label: '写入值', type: 'input', required: true },
  ],
  word_replace: [
    { name: 'file', label: '文件路径', type: 'input', required: true },
    { name: 'search', label: '查找内容', type: 'input', required: true },
    { name: 'replace', label: '替换为', type: 'input', required: true },
  ],
  pdf_read: [
    { name: 'file', label: '文件路径', type: 'input', required: true },
  ],
};

const PropertyPanel: React.FC<PropertyPanelProps> = ({ node, graph }) => {
  const [form] = Form.useForm();
  const [nodeType, setNodeType] = useState<string | null>(null);

  useEffect(() => {
    if (node) {
      const data = node.getData();
      setNodeType(data.type || null);
      form.setFieldsValue(data.params || {});
    } else {
      form.resetFields();
      setNodeType(null);
    }
  }, [node, form]);

  // 保存属性
  const handleSave = () => {
    if (!node || !graph) return;
    form.validateFields().then(values => {
      node.setData({
        ...node.getData(),
        params: values,
      });
      message.success('属性保存成功');
    });
  };

  if (!node) {
    return (
      <div style={{ padding: '16px' }}>
        <Text type="secondary">请选择一个节点编辑属性</Text>
      </div>
    );
  }

  const config = nodeType ? nodeConfig[nodeType] || [] : [];
  const nodeData = node.getData();

  return (
    <div style={{ padding: '16px' }}>
      <Text strong style={{ fontSize: '14px', marginBottom: '16px', display: 'block' }}>
        属性编辑
      </Text>
      
      <div style={{ marginBottom: '16px' }}>
        <Text type="secondary">节点类型: </Text>
        <Text strong>{nodeData.type}</Text>
      </div>

      <Divider />

      <Form
        form={form}
        layout="vertical"
        size="small"
      >
        {config.map((field) => (
          <Form.Item
            key={field.name}
            name={field.name}
            label={field.label}
            rules={field.required ? [{ required: true, message: `请输入${field.label}` }] : []}
          >
            {field.type === 'input' && <Input placeholder={`请输入${field.label}`} />}
            {field.type === 'number' && <InputNumber style={{ width: '100%' }} placeholder={`请输入${field.label}`} />}
            {field.type === 'textarea' && <TextArea rows={3} placeholder={`请输入${field.label}`} />}
            {field.type === 'select' && (
              <Select placeholder={`请选择${field.label}`}>
                {field.options?.map(opt => (
                  <Option key={opt.value} value={opt.value}>{opt.label}</Option>
                ))}
              </Select>
            )}
          </Form.Item>
        ))}

        {config.length > 0 && (
          <Form.Item>
            <Button 
              type="primary" 
              icon={<SaveOutlined />} 
              onClick={handleSave}
              block
            >
              保存属性
            </Button>
          </Form.Item>
        )}

        {config.length === 0 && (
          <Text type="secondary">该节点无需配置参数</Text>
        )}
      </Form>
    </div>
  );
};

export default PropertyPanel;
