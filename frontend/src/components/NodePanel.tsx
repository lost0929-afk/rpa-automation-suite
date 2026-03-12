import React from 'react';
import { Collapse, Typography } from 'antd';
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
    nodes: [
      { type: 'log', label: '打印日志' },
      { type: 'delay', label: '等待' },
      { type: 'run_command', label: '执行命令' },
      { type: 'message_box', label: '弹窗提示' },
    ]
  },
  {
    name: '鼠标操作',
    nodes: [
      { type: 'mouse_move', label: '鼠标移动' },
      { type: 'mouse_click', label: '鼠标点击' },
      { type: 'mouse_double_click', label: '鼠标双击' },
      { type: 'mouse_right_click', label: '右键点击' },
      { type: 'window_active', label: '激活窗口' },
    ]
  },
  {
    name: '键盘操作',
    nodes: [
      { type: 'key_input', label: '输入文本' },
      { type: 'key_shortcut', label: '快捷键' },
    ]
  },
  {
    name: '浏览器操作',
    nodes: [
      { type: 'open_url', label: '打开网址' },
    ]
  },
  {
    name: 'Office操作',
    nodes: [
      { type: 'excel_read', label: 'Excel读取' },
      { type: 'excel_write', label: 'Excel写入' },
      { type: 'word_replace', label: 'Word替换' },
      { type: 'pdf_read', label: 'PDF读取' },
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
            header={group.name}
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
