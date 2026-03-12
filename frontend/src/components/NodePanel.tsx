import React from 'react';
import { Collapse, Typography } from 'antd';
import { 
  FileTextOutlined, 
  MouseOutlined, 
  KeyboardOutlined, 
  GlobeOutlined, 
  FileExcelOutlined, 
  FileWordOutlined, 
  FilePdfOutlined,
  ClockCircleOutlined,
  MessageOutlined,
  CodeOutlined
} from '@ant-design/icons';
import { Graph } from '@antv/x6';

const { Panel } = Collapse;
const { Text } = Typography;

interface NodePanelProps {
  graph: Graph | null;
}

// 节点定义
const nodeGroups = [
  {
    name: '基础操作',
    icon: <FileTextOutlined />,
    nodes: [
      { type: 'log', label: '打印日志', icon: <MessageOutlined /> },
      { type: 'delay', label: '等待', icon: <ClockCircleOutlined /> },
      { type: 'run_command', label: '执行命令', icon: <CodeOutlined /> },
      { type: 'message_box', label: '弹窗提示', icon: <MessageOutlined /> },
    ]
  },
  {
    name: '鼠标操作',
    icon: <MouseOutlined />,
    nodes: [
      { type: 'mouse_move', label: '鼠标移动', icon: <MouseOutlined /> },
      { type: 'mouse_click', label: '鼠标点击', icon: <MouseOutlined /> },
      { type: 'mouse_double_click', label: '鼠标双击', icon: <MouseOutlined /> },
      { type: 'mouse_right_click', label: '右键点击', icon: <MouseOutlined /> },
      { type: 'window_active', label: '激活窗口', icon: <FileTextOutlined /> },
    ]
  },
  {
    name: '键盘操作',
    icon: <KeyboardOutlined />,
    nodes: [
      { type: 'key_input', label: '输入文本', icon: <KeyboardOutlined /> },
      { type: 'key_shortcut', label: '快捷键', icon: <KeyboardOutlined /> },
    ]
  },
  {
    name: '浏览器操作',
    icon: <GlobeOutlined />,
    nodes: [
      { type: 'open_url', label: '打开网址', icon: <GlobeOutlined /> },
    ]
  },
  {
    name: 'Office操作',
    icon: <FileExcelOutlined />,
    nodes: [
      { type: 'excel_read', label: 'Excel读取', icon: <FileExcelOutlined /> },
      { type: 'excel_write', label: 'Excel写入', icon: <FileExcelOutlined /> },
      { type: 'word_replace', label: 'Word替换', icon: <FileWordOutlined /> },
      { type: 'pdf_read', label: 'PDF读取', icon: <FilePdfOutlined /> },
    ]
  }
];

const NodePanel: React.FC<NodePanelProps> = ({ graph }) => {
  // 拖拽开始
  const onDragStart = (e: React.DragEvent, nodeType: string, label: string) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/x6-node', JSON.stringify({
      type: nodeType,
      label: label,
      width: 180,
      height: 60,
    }));
  };

  return (
    <div style={{ padding: '16px' }}>
      <Text strong style={{ fontSize: '14px', marginBottom: '16px', display: 'block' }}>
        节点库
      </Text>
      <Collapse defaultActiveKey={['0', '1', '2', '3', '4']} ghost>
        {nodeGroups.map((group, groupIndex) => (
          <Panel 
            key={groupIndex} 
            header={
              <span>
                {group.icon} {group.name}
              </span>
            }
          >
            {group.nodes.map((node, nodeIndex) => (
              <div
                key={nodeIndex}
                draggable
                onDragStart={(e) => onDragStart(e, node.type, node.label)}
                style={{
                  padding: '8px 12px',
                  margin: '4px 0',
                  background: '#f5f5f5',
                  borderRadius: '4px',
                  cursor: 'move',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {node.icon}
                <span>{node.label}</span>
              </div>
            ))}
          </Panel>
        ))}
      </Collapse>
    </div>
  );
};

export default NodePanel;
