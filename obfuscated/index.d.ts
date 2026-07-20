import { Riffy } from 'riffy';
import type { Client } from 'discord.js';
import { VaparkLinkOptions, VaparkLinkStatus } from './types';
declare class VaparkLink {
    private client;
    private riffy;
    private healthChecker;
    private options;
    private nodes;
    private nodeStatus;
    private healthCheckTimer;
    private reconnectTimer;
    private initialized;
    private connectionResolve;
    constructor(client: Client, options?: VaparkLinkOptions);
    initialize(): Promise<Riffy>;
    private createRiffy;
    private setupEventListeners;
    private startMonitoring;
    private monitorNodes;
    private attemptReconnect;
    waitForConnection(timeout?: number): Promise<boolean>;
    hasConnectedNodes(): boolean;
    getConnectedNodeCount(): number;
    getStatus(): VaparkLinkStatus;
    getRiffy(): Riffy | null;
    private findNodeId;
    destroy(): void;
    private logBanner;
    private logInfo;
    private logSuccess;
    private logWarning;
    private logError;
}
export declare function createVaparkLink(client: Client, options?: VaparkLinkOptions): Promise<VaparkLink>;
export { VaparkLink };
export { NodeHealthChecker } from './health-checker';
export { getGlobalNodePool, getNodes, getTotalPoolSize, hasAvailableNodes } from './lavalink-pool';
export type { LavalinkNodeConfig, VaparkLinkOptions, VaparkLinkStatus, NodeStatus, NodeHealthCheckResult } from './types';
declare const _default: {
    VaparkLink: typeof VaparkLink;
    createVaparkLink: typeof createVaparkLink;
};
export default _default;
//# sourceMappingURL=index.d.ts.map