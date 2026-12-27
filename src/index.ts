import joplin from 'api';
import { MenuItemLocation, ToolbarButtonLocation } from 'api/types';

const COMMAND = 'justCodeBlock.toggle';

joplin.plugins.register({
	onStart: async function() {
		await joplin.commands.register({
			name: COMMAND,
			label: 'Toggle code block',
			iconName: 'fas fa-laptop-code',
			// Always a fenced block, even for a single word; running it again on a fenced selection unwraps it.
			execute: async () => {
				const text: string = (await joplin.commands.execute('selectedText')) || '';
				const fenced = /^```[^\n]*\n([\s\S]*?)\n?```$/.exec(text.trim());
				const result = fenced ? fenced[1] : '\n```\n' + text + '\n```\n';
				await joplin.commands.execute('replaceSelection', result);
			},
		});

		await joplin.views.toolbarButtons.create('justCodeBlockButton', COMMAND, ToolbarButtonLocation.EditorToolbar);

		await joplin.views.menuItems.create('justCodeBlockMenuItem', COMMAND, MenuItemLocation.Edit, {
			accelerator: 'CmdOrCtrl+Shift+K',
		});
	},
});
