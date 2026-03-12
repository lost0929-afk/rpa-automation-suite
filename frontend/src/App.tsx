import React, { useState, useRef, useEffect } from 'react';
import { Layout, Menu, Button, message } from 'antd';
import { PlayCircleOutlined, SaveOutlined, ExportOutlined, FolderOpenOutlined } from '@ant-design/icons';
import { Graph } from '@antv/x6';
import NodePanel from './components/NodePanel';
import PropertyPanel from './components/PropertyPanel';
import FlowCanvas from './components/FlowCanvas';
import './App.css';

const { Header, Sider, Content } = Layout;

const App: React.FC = () => {
  const [graph, setGraph] = useState<Graph | null>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [flowName, setFlowName] = useState<string>('未命名流程');

  // 保存流程
  const handleSave = () => {
    if (!graph) return;
    const data = graph.toJSON();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${flowName}.json`;
    a.click();
    message.success('流程保存成功');
  };

  // 运行流程
  const handleRun = () => {
    if (!graph) return;
    const data = graph.toJSON();
    // 调用后端接口执行流程
    fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => {
      if (res.success) {
        message.success('流程执行成功');
      } else {
        message.error('流程执行失败: ' + res.error);
      }
    });
  };

  // 导出为EXE
  const handleExport = () => {
    if (!graph) return;
    const data = graph.toJSON();
    fetch('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.blob()).then(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${flowName}.exe`;
      a.click();
      message.success('EXE导出成功');
    });
  };

  return (
    <Layout style={{ height: '100vh' }}>
      <Header style={{ background: '#fff', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
          🐂 RPA可视化设计器
        </div>
        <div>
          <Button 
            icon={<FolderOpenOutlined />} 
            style={{ marginRight: 8 }}
            onClick={() => document.getElementById('fileInput')?.click()}
          >
            打开流程
          </Button>
          <input 
            type="file" 
            id="fileInput" 
            style={{ display: 'none' }} 
            accept=".json"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                  try {
                    const data = JSON.parse(event.target?.result as string);
                    graph?.fromJSON(data);
                    message.success('流程加载成功');
                  } catch (e) {
                    message.error('流程文件格式错误');
                  }
                };
                reader.readAsText(file);
              }
            }}
          />
          <Button 
            icon={<SaveOutlined />} 
            style={{ marginRight: 8 }}
            onClick={handleSave}
          >
            保存流程
          </Button>
          <Button 
            type="primary" 
            icon={<PlayCircleOutlined />} 
            style={{ marginRight: 8 }}
            onClick={handleRun}
          >
            运行流程
          </Button>
          <Button 
            icon={<ExportOutlined />}
            onClick={handleExport}
          >
            导出EXE
          </Button>
        </div>
      </Header>
      <Layout>
        <Sider width={240} style={{ background: '#fff' }}>
          <NodePanel graph={graph} />
        </Sider>
        <Content style={{ background: '#f5f5f5', position: 'relative' }}>
          <FlowCanvas onGraphReady={setGraph} onNodeSelect={setSelectedNode} />
        </Content>
        <Sider width={300} style={{ background: '#fff' }}>
          <PropertyPanel node={selectedNode} graph={graph} />
        </Sider>
      </Layout>
    </Layout>
  );
};

export default App;
