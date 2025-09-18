import type {
    IExecuteFunctions,
    INodeExecutionData,
    INodeType,
    INodeTypeBaseDescription,
    INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionType } from 'n8n-workflow';

export const kaniabiVersionDescription: INodeTypeDescription = {
		displayName: 'KaniabiNotion',
		name: 'kaniabiNotion',
		icon: { light: 'file:notion.svg', dark: 'file:notion.dark.svg' },
		group: ['output'],
		version: [2, 2.1, 2.2],
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Consume Notion API (Kaniabi Custom)',
		defaults: {
				name: 'KaniabiNotion',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],
		usableAsTool: true,
		credentials: [
				{
						name: 'kaniabiNotionApi',
						required: true,
				},
		],
		properties: [
				// ...existing code...
		],
};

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
