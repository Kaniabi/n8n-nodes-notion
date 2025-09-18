import type {
    IExecuteFunctions,
    INodeExecutionData,
    INodeType,
    INodeTypeBaseDescription,
    INodeTypeDescription,
} from 'n8n-workflow';

import { kaniabiVersionDescription } from './VersionDescription';

export class KaniabiNotionV2 implements INodeType {
    description: INodeTypeDescription;

    constructor(baseDescription: INodeTypeBaseDescription) {
        this.description = {
            ...baseDescription,
            ...kaniabiVersionDescription,
        };
    }

    // methods property removed; implement if needed

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        // TODO: Implement node logic
        return [[]];
    }
}
