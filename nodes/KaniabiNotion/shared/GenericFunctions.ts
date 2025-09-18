import type {
    IHookFunctions,
    IExecuteFunctions,
    ILoadOptionsFunctions,
    IPollFunctions,
    IHttpRequestMethods,
    IDataObject,
} from 'n8n-workflow';

// Basic implementation for Notion API request
export async function kaniabiNotionApiRequest(
    this: IHookFunctions | IExecuteFunctions | ILoadOptionsFunctions | IPollFunctions,
    method: IHttpRequestMethods,
    resource: string,
    body: any = {},
    qs: IDataObject = {},
    uri?: string,
    option: IDataObject = {},
): Promise<any> {
    let options: IDataObject = {
        headers: {
            'Notion-Version': '2022-02-22',
        },
        method,
        qs,
        body,
        uri: uri || `https://api.notion.com/v1${resource}`,
        json: true,
    };
    options = Object.assign({}, options, option);
    if (Object.keys(body as IDataObject).length === 0) {
        delete options.body;
    }
    if (!uri) {
        return await this.helpers.requestWithAuthentication.call(this, 'kaniabiNotionApi', options);
    }
    return await this.helpers.request(options);
}

export async function kaniabiNotionApiRequestAllItems(
    this: IExecuteFunctions | ILoadOptionsFunctions | IPollFunctions,
    propertyName: string,
    method: IHttpRequestMethods,
    endpoint: string,
    body: any = {},
    query: IDataObject = {},
): Promise<any> {
    const returnData: IDataObject[] = [];
    let responseData;
    do {
        responseData = await kaniabiNotionApiRequest.call(this, method, endpoint, body, query);
        const { next_cursor } = responseData;
        body.start_cursor = next_cursor;
        returnData.push.apply(returnData, responseData[propertyName] as IDataObject[]);
        const limit = query.limit as number | undefined;
        if (limit && limit <= returnData.length) {
            return returnData;
        }
    } while (responseData.has_more !== false);
    return returnData;
}

export async function kaniabiNotionApiRequestGetBlockChildrens(
    this: IExecuteFunctions | ILoadOptionsFunctions | IPollFunctions,
    blocks: IDataObject[],
    responseData: IDataObject[] = [],
    limit?: number,
) {
    if (blocks.length === 0) return responseData;
    for (const block of blocks) {
        responseData.push(block);
        if (block.type === 'child_page') continue;
        if (block.has_children) {
            let childrens = await kaniabiNotionApiRequestAllItems.call(
                this,
                'results',
                'GET',
                `/blocks/${block.id}/children`,
            );
            childrens = (childrens || []).map((entry: IDataObject) => ({
                object: entry.object,
                parent_id: block.id,
                ...entry,
            }));
            await kaniabiNotionApiRequestGetBlockChildrens.call(this, childrens, responseData);
        }
        if (limit && responseData.length === limit) {
            return responseData;
        }
        if (limit && responseData.length > limit) {
            return responseData.slice(0, limit);
        }
    }
    return responseData;
}

// Simple implementation for simplifyObjects
export function simplifyObjects(objects: any, download = false, version = 2) {
    if (!Array.isArray(objects)) {
        objects = [objects];
    }
    const results: IDataObject[] = [];
    for (const obj of objects) {
        results.push(obj);
    }
    return results;
}
