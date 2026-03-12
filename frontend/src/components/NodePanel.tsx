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
      { type: 'variable_set', label: '设置变量' },
      { type: 'variable_get', label: '获取变量' },
    ]
  },
  {
    name: '流程控制',
    nodes: [
      { type: 'if', label: '条件判断' },
      { type: 'for_loop', label: 'for循环' },
      { type: 'while_loop', label: 'while循环' },
      { type: 'break', label: '跳出循环' },
      { type: 'continue', label: '继续循环' },
    ]
  },
  {
    name: '鼠标操作',
    nodes: [
      { type: 'mouse_move', label: '鼠标移动' },
      { type: 'mouse_click', label: '鼠标点击' },
      { type: 'mouse_double_click', label: '鼠标双击' },
      { type: 'mouse_right_click', label: '右键点击' },
      { type: 'mouse_drag', label: '鼠标拖拽' },
      { type: 'window_active', label: '激活窗口' },
    ]
  },
  {
    name: '键盘操作',
    nodes: [
      { type: 'key_input', label: '输入文本' },
      { type: 'key_shortcut', label: '快捷键' },
      { type: 'key_press', label: '按键按下' },
      { type: 'key_release', label: '按键释放' },
    ]
  },
  {
    name: '浏览器操作',
    nodes: [
      { type: 'browser_open', label: '打开浏览器' },
      { type: 'browser_close', label: '关闭浏览器' },
      { type: 'open_url', label: '打开网址' },
      { type: 'tab_switch', label: '切换标签页' },
      { type: 'page_screenshot', label: '网页截图' },
      { type: 'element_click', label: '点击元素' },
      { type: 'element_input', label: '输入元素' },
      { type: 'element_wait', label: '等待元素' },
      { type: 'element_get_text', label: '获取元素文本' },
      { type: 'element_get_attr', label: '获取元素属性' },
      { type: 'element_exists', label: '判断元素存在' },
    ]
  },
  {
    name: 'Office操作',
    nodes: [
      { type: 'excel_create', label: '新建Excel' },
      { type: 'excel_read', label: 'Excel读取' },
      { type: 'excel_write', label: 'Excel写入' },
      { type: 'excel_append', label: 'Excel追加行' },
      { type: 'excel_save', label: '保存Excel' },
      { type: 'word_replace', label: 'Word替换' },
      { type: 'word_read', label: 'Word读取' },
      { type: 'pdf_read', label: 'PDF读取' },
      { type: 'pdf_merge', label: 'PDF合并' },
    ]
  },
  {
    name: '数据处理',
    nodes: [
      { type: 'regex_extract', label: '正则提取' },
      { type: 'string_concat', label: '字符串拼接' },
      { type: 'string_replace', label: '字符串替换' },
      { type: 'json_parse', label: 'JSON解析' },
      { type: 'json_stringify', label: 'JSON序列化' },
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
