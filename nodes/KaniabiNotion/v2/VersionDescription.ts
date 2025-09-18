
import type { INodeTypeDescription } from 'n8n-workflow';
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
