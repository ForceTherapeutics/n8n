import type { StoryObj } from '@storybook/vue3';
import { onMounted } from 'vue';

import { createChat } from '@n8n/chat/index';
import type { ChatOptions } from '@n8n/chat/types';

const webhookUrl = 'http://192.168.1.175:5678/webhook/fb89a8dc-075f-4de6-8c08-553c15a5f52e/chat';

const meta = {
	title: 'Chat',
	render: (args: Partial<ChatOptions>) => ({
		setup() {
			onMounted(() => {
				createChat(args);
			});

			return {};
		},
		template: '<div id="n8n-chat" />',
	}),
	parameters: {
		layout: 'fullscreen',
	},
	tags: ['autodocs'],
};

// eslint-disable-next-line import-x/no-default-export
export default meta;
type Story = StoryObj<typeof meta>;

export const Fullscreen: Story = {
	args: {
		webhookUrl,
		mode: 'fullscreen',
		enableStreaming: false,
		loadPreviousSession: false,
	} satisfies Partial<ChatOptions>,
};

export const Windowed: Story = {
	args: {
		webhookUrl,
		mode: 'window',
		enableStreaming: false,
		loadPreviousSession: false,
		messageCommands: {
			livechat: (args) => {
				window.alert(args.message);
			},
		},
		messageParser: (text: string) => {
			return text.replace(/\[\[resource_ids:\s*([0-9,\s]+)\s*\]\]/g, (_, ids: string) => {
				// Split the IDs, trim whitespace, remove empties
				const idList = ids
					.split(',')
					.map((id: string) => id.trim())
					.filter(Boolean);

				// Convert each ID to a Markdown link
				const links = idList.map((id) => `[🔗](/resource/${id})`);

				// Join links with a space (change to ", " if preferred)
				return links.join(' ');
			});
		},
	} satisfies Partial<ChatOptions>,
};

export const WorkflowChat: Story = {
	name: 'Workflow Chat',
	args: {
		webhookUrl: 'http://localhost:5678/webhook/ad324b56-3e40-4b27-874f-58d150504edc/chat',
		mode: 'fullscreen',
		allowedFilesMimeTypes: 'image/*,text/*,audio/*, application/pdf',
		allowFileUploads: true,
		showWelcomeScreen: false,
		initialMessages: [],
		enableStreaming: false,
		loadPreviousSession: false,
	} satisfies Partial<ChatOptions>,
};
