import { LavalinkNodeConfig, NodeHealthCheckResult } from './types';
export declare class NodeHealthChecker {
    private timeout;
    constructor(timeout?: number);
    checkNode(node: LavalinkNodeConfig): Promise<NodeHealthCheckResult>;
    checkAll(nodes: LavalinkNodeConfig[]): Promise<NodeHealthCheckResult[]>;
    getOnlineNodes(nodes: LavalinkNodeConfig[]): Promise<LavalinkNodeConfig[]>;
    getFastestNodes(nodes: LavalinkNodeConfig[], maxCount?: number): Promise<LavalinkNodeConfig[]>;
}
//# sourceMappingURL=health-checker.d.ts.map