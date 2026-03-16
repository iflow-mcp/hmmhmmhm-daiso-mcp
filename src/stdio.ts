#!/usr/bin/env node

/**
 * Stdio MCP服务器入口点
 * 支持通过stdio协议运行MCP服务器
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

import { ServiceRegistry } from './core/registry.js';
import { createDaisoService } from './services/daiso/index.js';
import { createOliveyoungService } from './services/oliveyoung/index.js';
import { createMegaboxService } from './services/megabox/index.js';
import { createCgvService } from './services/cgv/index.js';
import { createLotteCinemaService } from './services/lottecinema/index.js';
import { createLotteMartService } from './services/lottemart/index.js';
import { createCuService } from './services/cu/index.js';
import { createEmart24Service } from './services/emart24/index.js';
import { createGs25Service } from './services/gs25/index.js';
import { createSevenElevenService } from './services/seveneleven/index.js';

// 服务器元数据
const SERVER_NAME = 'multi-service-mcp';
const SERVER_VERSION = '1.0.0';

/**
 * 创建服务注册表
 */
const createRegistry = () => {
  const registry = new ServiceRegistry();

  registry.registerAll([
    createDaisoService,
    createGs25Service,
    createSevenElevenService,
    createCuService,
    createEmart24Service,
    createLotteMartService,
    createMegaboxService,
    createLotteCinemaService,
    createCgvService,
    createOliveyoungService,
  ]);

  return registry;
};

/**
 * 创建MCP服务器
 */
const createMcpServer = () => {
  const registry = createRegistry();
  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  registry.applyToServer(server);

  return server;
};

/**
 * 主函数
 */
async function main() {
  const server = createMcpServer();
  const transport = new StdioServerTransport();

  await server.connect(transport);
}

main().catch((error) => {
  console.error('Fatal error in stdio server:', error);
  process.exit(1);
});