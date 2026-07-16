import type { Icon, ICredentialType, INodeProperties } from 'n8n-workflow';

export class AwsApi implements ICredentialType {
	name = 'awsApi';

	displayName = 'AWS API';

	icon: Icon = 'file:s3.svg';

	documentationUrl = 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Key ID',
			name: 'accessKeyId',
			type: 'string',
			default: '',
			required: true,
		},
		{
			displayName: 'Secret Access Key',
			name: 'secretAccessKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
		},
		{
			displayName: 'Session Token',
			name: 'sessionToken',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			description: 'Only required when using temporary credentials (STS)',
		},
		{
			displayName: 'Region',
			name: 'region',
			type: 'string',
			default: 'us-east-1',
			required: true,
			description: 'Default AWS region, e.g. us-east-1. Can be overridden per node.',
		},
	];
}
