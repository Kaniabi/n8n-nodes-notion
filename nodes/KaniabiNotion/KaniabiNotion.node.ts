import type { INodeTypeBaseDescription, IVersionedNodeType } from 'n8n-workflow';
import { VersionedNodeType } from 'n8n-workflow';

import { KaniabiNotionV2 } from './v2/KaniabiNotionV2.node';

export class KaniabiNotion extends VersionedNodeType {
    constructor() {
        const baseDescription: INodeTypeBaseDescription = {
            displayName: 'KaniabiNotion',
            name: 'kaniabiNotion',
            icon: { light: 'file:notion.svg', dark: 'file:notion.dark.svg' },
            group: ['output'],
            subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
            description: 'Consume Notion API (Kaniabi Custom)',
            defaultVersion: 2.2,
        };

        const nodeVersions: IVersionedNodeType['nodeVersions'] = {
            2: new KaniabiNotionV2(baseDescription),
            2.1: new KaniabiNotionV2(baseDescription),
            2.2: new KaniabiNotionV2(baseDescription),
        };

        super(nodeVersions, baseDescription);
    }
}
