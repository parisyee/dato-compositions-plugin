import { connect, Field, ManualFieldExtensionsCtx, RenderFieldExtensionCtx } from "datocms-plugin-sdk";
import "datocms-react-ui/styles.css";
import ConfigScreen from "./entrypoints/ConfigScreen";
import CompositionSourceValidator from './entrypoints/CompositionSourceValidator';
import { render } from "./utils/render";

connect({
	renderConfigScreen(ctx) {
		return render(<ConfigScreen ctx={ctx} />);
	},
	// renderFieldExtension(fieldExtensionId: string, ctx: RenderFieldExtensionCtx) {
	// 	switch (fieldExtensionId) {
	// 		case 'compositionSourceValidator':
	// 			return render(<CompositionSourceValidator ctx={ctx} />);
	// 		default:
	// 			return render(<div>Unknown field extension: {fieldExtensionId}</div>);
	// 	}
	// },
	manualFieldExtensions(ctx: ManualFieldExtensionsCtx) {
		return [
			{
				id: 'compositionSourceValidator',
				name: 'Composition Source Validator',
				type: 'editor',
				fieldTypes: ['json'],
			},
		];
	},
});
