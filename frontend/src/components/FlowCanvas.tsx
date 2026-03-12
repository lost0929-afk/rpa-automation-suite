import React, { useEffect, useRef } from 'react';
import { Graph } from '@antv/x6';
import { Rect } from '@antv/x6/lib/shape';
import { message } from 'antd';

interface FlowCanvasProps {
  onGraphReady: (graph: Graph) => void;
  onNodeSelect: (node: any) => void;
}

// 自定义节点
const FlowNode = Rect.define({
  constructorName: 'FlowNode',
  width: 180,
  height: 60,
  attrs: {
    body: {
      stroke: '#5F95FF',
      strokeWidth: 2,
      fill: '#EFF4FF',
      rx: 8,
      ry: 8,
    },
    label: {
      fontSize: 14,
      fill: '#262626',
    },
  },
  ports: {
    groups: {
      top: {
        position: 'top',
        attrs: {
          circle: {
            r: 4,
            magnet: true,
            stroke: '#5F95FF',
            strokeWidth: 1,
            fill: '#fff',
          },
        },
      },
      bottom: {
        position: 'bottom',
        attrs: {
          circle: {
            r: 4,
            magnet: true,
            stroke: '#5F95FF',
            strokeWidth: 1,
            fill: '#fff',
          },
        },
      },
    },
    items: [
      { group: 'top', id: 'port-top' },
      { group: 'bottom', id: 'port-bottom' },
    ],
  },
});

// 注册节点
Graph.registerNode('flow-node', FlowNode, true);

const FlowCanvas: React.FC<FlowCanvasProps> = ({ onGraphReady, onNodeSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<Graph | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const graph: Graph = new Graph({
      container: containerRef.current,
      width: containerRef.current.offsetWidth,
      height: containerRef.current.offsetHeight,
      grid: {
        size: 10,
        visible: true,
        type: 'dot',
        args: {
          color: '#a0a0a0',
          thickness: 1,
        },
      },
      panning: {
        enabled: true,
        modifiers: 'shift',
      },
      mousewheel: {
        enabled: true,
        modifiers: 'ctrl',
        factor: 1.1,
        maxScale: 1.5,
        minScale: 0.5,
      },
      connecting: {
        router: 'manhattan',
        connector: {
          name: 'rounded',
          args: {
            radius: 8,
          },
        },
        anchor: 'center',
        connectionPoint: 'anchor',
        allowBlank: false,
        allowLoop: false,
        allowMulti: false,
        snap: {
          radius: 20,
        },
        createEdge() {
          return graph.createEdge({
            attrs: {
              line: {
                stroke: '#5F95FF',
                strokeWidth: 2,
                targetMarker: {
                  name: 'classic',
                  size: 8,
                },
              },
            },
            zIndex: 0,
            labels: [
              {
                position: 0.5,
                attrs: {
                  label: {
                    text: '→',
                    fontSize: 14,
                    fill: '#5F95FF',
                  },
                },
              },
            ],
          });
        },
        validateConnection({ sourceCell, targetCell, sourceMagnet, targetMagnet }) {
          // 只能从底部端口连接到顶部端口，保证流程顺序
          if (sourceMagnet?.getAttribute('port-group') !== 'bottom') return false;
          if (targetMagnet?.getAttribute('port-group') !== 'top') return false;
          // 不允许循环连接
          if (sourceCell === targetCell) return false;
          return true;
        },
      },
      highlighting: {
        magnetAdsorbed: {
          name: 'stroke',
          args: {
            attrs: {
              fill: '#5F95FF',
              stroke: '#5F95FF',
            },
          },
        },
      },

    });

    // 监听节点选中
    graph.on('node:click', ({ node }) => {
      onNodeSelect(node);
    });

    // 监听画布点击，取消选中
    graph.on('blank:click', () => {
      onNodeSelect(null);
    });

    // 支持拖拽添加节点
    containerRef.current.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer!.dropEffect = 'move';
    });

    containerRef.current.addEventListener('drop', (e) => {
      e.preventDefault();
      const data = e.dataTransfer!.getData('application/x6-node');
      if (data) {
        const nodeData = JSON.parse(data);
        const point = graph.clientToLocal(e.clientX, e.clientY);
        const node = graph.addNode({
          shape: 'flow-node',
          x: point.x - nodeData.width / 2,
          y: point.y - nodeData.height / 2,
          width: nodeData.width,
          height: nodeData.height,
          label: nodeData.label,
          data: {
            type: nodeData.type,
            params: {},
          },
        });
        onNodeSelect(node);
        message.success(`已添加节点: ${nodeData.label}`);
      }
    });

    graphRef.current = graph;
    onGraphReady(graph);

    // 窗口大小变化时调整画布大小
    const handleResize = () => {
      if (containerRef.current) {
        graph.resize(containerRef.current.offsetWidth, containerRef.current.offsetHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      graph.dispose();
    };
  }, [onGraphReady, onNodeSelect]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
};

export default FlowCanvas;
