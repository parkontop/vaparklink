export interface LavalinkNodeConfig {
    host: string;
    port: number;
    password: string;
    secure?: boolean;
    name?: string;
}
export interface NodeStatus {
    online: boolean;
    lastCheck: Date | null;
    lastError: string | null;
}
export interface VaparkLinkOptions {
    clientId?: string;
    defaultSearchPlatform?: 'ytsearch' | 'scsearch' | 'ytsearch' | string;
    autoReconnect?: boolean;
    reconnectInterval?: number;
    healthCheckInterval?: number;
    requestTimeout?: number;
    maxNodes?: number;
}
export interface NodeHealthCheckResult {
    nodeId: string;
    online: boolean;
    responseTime: number;
    version?: string;
}
export interface VaparkLinkStatus {
    totalNodes: number;
    onlineNodes: number;
    offlineNodes: number;
    currentNodes: LavalinkNodeConfig[];
    lastRefresh: Date | null;
}
//# sourceMappingURL=types.d.ts.map